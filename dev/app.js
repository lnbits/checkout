const {call, request, connect, followTheme} = window.checkoutBridge
const openPage = url => request({action: 'navigation.open_new_tab', url})
const error = e =>
  Quasar.Notify.create({
    type: 'negative',
    message: e.message || 'Checkout unavailable.'
  })
async function allRows(path) {
  const rows = []
  for (let offset = 0; ; offset += 100) {
    const page = await call(path + '?limit=100&offset=' + offset)
    rows.push(...page)
    if (page.length < 100) return rows
    if (offset > 0 && page[0].id === rows[0].id)
      throw new Error('Unable to paginate results.')
  }
}
const utils = {
  formatBalance(amount) {
    return Number(amount).toLocaleString() + ' sats'
  },
  async copyText(text) {
    try {
      await Quasar.copyToClipboard(text)
      Quasar.Notify.create({message: 'Copied', type: 'positive'})
    } catch {
      Quasar.Dialog.create({
        message: 'Select and copy',
        prompt: {model: text, type: 'textarea'}
      })
    }
  }
}
function cashier(id, port) {
  const theme = checkoutTheme()
  return {
    render: publicView,
    data: () => ({
      charge: null,
      tab: 'uqr',
      missing: false,
      g: {denomination: 'sats'},
      utils
    }),
    computed: {
      hasEnded() {
        return this.charge.paid || this.charge.timeSecondsLeft <= 0
      },
      mempoolLink() {
        return (
          this.charge.mempool_url + '/address/' + this.charge.onchainaddress
        )
      },
      unifiedQR() {
        const c = this.charge
        const address = /^(bc1|tb1|bcrt1)/i.test(c.onchainaddress)
          ? c.onchainaddress.toUpperCase()
          : c.onchainaddress
        return (
          'bitcoin:' +
          address +
          '?amount=' +
          (c.amount / 1e8).toFixed(8) +
          (c.payment_request
            ? '&lightning=' + c.payment_request.toUpperCase()
            : '')
        )
      }
    },
    methods: {
      open: openPage,
      async poll() {
        if (this.busy) return
        this.busy = true
        try {
          const c = await call('/charge/public/' + id)
          if (!this.charge) this.tab = c.onchainaddress ? 'uqr' : 'ln'
          if (this.charge && !this.charge.paid && c.paid) {
            this.$q.notify({
              message: this.$t('satspay.payment_received'),
              type: 'positive'
            })
            if (c.completelink)
              this.redirect = setTimeout(
                () => openPage(c.completelink).catch(error),
                5000
              )
          }
          this.charge = mapCharge(c)
          await this.$nextTick()
          theme.apply(c.style)
          this.missing = false
        } catch {
          this.missing = !this.charge
        } finally {
          this.busy = false
        }
      },
      changed({data}) {
        if (data?.event === 'websocket.message' && data.itemId === id)
          this.poll()
      }
    },
    async mounted() {
      document.body.id = 'custom-css'
      this.observer = new MutationObserver(records => {
        if (
          records.some(r =>
            Array.from(r.addedNodes).some(n => n.nodeType === 1)
          )
        )
          theme.apply(this.charge?.style)
      })
      this.observer.observe(document.querySelector('#checkout'), {
        childList: true,
        subtree: true
      })
      port.addEventListener('message', this.changed)
      await this.poll()
      this.clock = setInterval(() => {
        if (this.charge) this.charge = mapCharge(this.charge)
      }, 1000)
      this.timer = setInterval(() => {
        if (!this.charge?.paid) this.poll()
      }, 5000)
      await request({
        action: 'websocket.subscribe',
        itemId: id,
        subscriptionId: id
      }).catch(error)
    },
    beforeUnmount() {
      this.observer.disconnect()
      theme.reset()
      clearInterval(this.timer)
      clearInterval(this.clock)
      clearTimeout(this.redirect)
      port.removeEventListener('message', this.changed)
      request({action: 'websocket.unsubscribe', subscriptionId: id}).catch(
        () => {}
      )
    }
  }
}
async function start() {
  const context = await request({action: 'context'})
  const app = Vue.createApp(
    context.public
      ? cashier(context.routeParams.charge_id, await connect())
      : admin
  )
  app.use(Quasar, {plugins: {Notify: Quasar.Notify, Dialog: Quasar.Dialog}})
  app.component('qrcode-vue', QrcodeVue.default)
  app.component('satspay-show-qr', {
    render: qrView,
    props: ['chargeId', 'chargeAmount', 'type', 'value', 'href'],
    data: () => ({utils}),
    methods: {
      download(format) {
        return call(
          '/charge/qr/' +
            encodeURIComponent(this.chargeId) +
            '/' +
            this.type +
            '/' +
            format
        ).catch(error)
      },
      copySvg() {
        const svg = this.$refs.code.$el.cloneNode(true)
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
        svg.removeAttribute('class')
        return utils.copyText(svg.outerHTML)
      }
    },
    computed: {
      chargeAmountBtc() {
        return (this.chargeAmount / 1e8).toFixed(8)
      }
    }
  })
  app.config.errorHandler = error
  const lang = messages[navigator.language.slice(0, 2)] || messages.en
  app.config.globalProperties.$t = (key, args = {}) => {
    const name = key.split('.')[1]
    return (lang.satspay[name] || messages.en.satspay[name] || key).replace(
      /\{(\w+)\}/g,
      (_, k) => args[k] ?? ''
    )
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]')
    if (!link) return
    event.preventDefault()
    openPage(link.href).catch(error)
  })
  await followTheme()
  app.mount('#checkout')
}
start().catch(e => {
  document.querySelector('#checkout').textContent = e.message
})
