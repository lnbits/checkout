const mapCharge = (obj, oldObj = {}) => {
  let charge = {...oldObj, ...obj}
  charge.displayUrl = ['/ext/checkout/', obj.id].join('')
  charge.expanded = oldObj.expanded || false
  charge.extra =
    charge.extra && typeof charge.extra == 'string'
      ? JSON.parse(charge.extra)
      : charge.extra
  const now = new Date().getTime() / 1000
  const then = new Date(charge.timestamp).getTime() / 1000
  const chargeTimeSeconds = charge.time * 60
  const secondsSinceCreated = chargeTimeSeconds - now + then
  charge.timeSecondsLeft = chargeTimeSeconds - now + then
  charge.timeLeft =
    charge.timeSecondsLeft <= 0
      ? '00:00:00'
      : secondsToTime(charge.timeSecondsLeft)
  charge.progress = progress(charge.time * 60, secondsSinceCreated)
  return charge
}

const padString = num => num.toString().padStart(2, '0')

const secondsToTime = seconds => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)
  return `${padString(hours)}:${padString(minutes)}:${padString(secs)}`
}

const progress = (startSeconds, currentSeconds) => {
  return 1 - (startSeconds - currentSeconds) / startSeconds
}

const admin = {
  render: adminView,
  computed: {
    currencies() {
      return [
        'satoshis',
        ...(this.g.allowedCurrencies || this.g.currencies || [])
      ]
    },
    onchainWalletOptions() {
      const core = this.coreOnchainWallets.map(wallet => ({
        label:
          `LNbits: ${wallet.name}` +
          (wallet.status === 'ready'
            ? ''
            : ` (${this.$t('satspay.onchain_wallet_not_ready')})`),
        value: `core:${wallet.id}`
      }))
      const watchonly = this.walletLinks.map(wallet => ({
        label: `Watchonly: ${wallet.label}`,
        value: wallet.id
      }))
      return [...core, ...watchonly]
    },
    selectedCoreWallet() {
      if (!this.onchainwallet?.startsWith('core:')) return null
      const walletId = this.onchainwallet.slice('core:'.length)
      return this.coreOnchainWallets.find(w => w.id === walletId) || null
    },
    selectedCoreWalletNotReady() {
      return (
        !!this.selectedCoreWallet && this.selectedCoreWallet.status !== 'ready'
      )
    },
    chargesColumns() {
      return [
        {
          name: 'theId',
          align: 'left',
          label: this.$t('satspay.col_id'),
          field: 'id'
        },
        {
          name: 'name',
          align: 'left',
          label: this.$t('satspay.col_name'),
          field: 'name'
        },
        {
          name: 'timeLeft',
          align: 'left',
          label: this.$t('satspay.col_time_left'),
          field: 'timeLeft'
        },
        {
          name: 'time to pay',
          align: 'left',
          label: this.$t('satspay.col_time_to_pay'),
          field: 'time'
        },
        {
          name: 'amount',
          align: 'left',
          label: this.$t('satspay.col_amount'),
          field: 'amount'
        },
        {
          name: 'balance',
          align: 'left',
          label: this.$t('satspay.col_balance'),
          field: 'balance'
        },
        {
          name: 'pending',
          align: 'left',
          label: this.$t('satspay.col_pending'),
          field: 'pending'
        },
        {
          name: 'onchain address',
          align: 'left',
          label: this.$t('satspay.col_onchain_address'),
          field: 'onchainaddress'
        },
        {
          name: 'LNbits wallet',
          align: 'left',
          label: this.$t('satspay.col_lnbits_wallet'),
          field: 'lnbitswallet'
        },
        {
          name: 'Webhook link',
          align: 'left',
          label: this.$t('satspay.col_webhook'),
          field: 'webhook'
        },
        {
          name: 'Paid link',
          align: 'left',
          label: this.$t('satspay.col_paid_link'),
          field: 'completelink'
        }
      ]
    },
    customCSSColumns() {
      return [
        {
          name: 'title',
          align: 'left',
          label: this.$t('satspay.col_css_title'),
          field: 'title'
        },
        {
          name: 'css_id',
          align: 'left',
          label: this.$t('satspay.col_css_id'),
          field: 'css_id'
        }
      ]
    }
  },
  data() {
    return {
      fiatRates: {},
      settings: {},
      showSettings: false,
      saving: false,
      g: {
        denomination: 'sats',
        user: {wallets: [], walletOptions: [], admin: false}
      },
      filter: '',
      network: 'Mainnet',
      balance: null,
      walletLinks: [],
      coreOnchainWallets: [],
      coreOnchainWalletsLoaded: false,
      chargeLinks: [],
      themeLinks: [],
      themeOptions: [],
      onchainwallet: '',
      rescanning: false,
      showAdvanced: false,
      chargesTable: {
        pagination: {rowsPerPage: 10}
      },
      customCSSTable: {
        pagination: {rowsPerPage: 10}
      },
      formDialogCharge: {
        show: false,
        data: {
          onchain: false,
          onchainwallet: '',
          zeroconf: false,
          fasttrack: false,
          lnbits: false,
          description: '',
          custom_css: '',
          time: null,
          amount: null,
          currency: 'satoshis'
        }
      },
      formDialogThemes: {
        show: false,
        data: {custom_css: ''}
      },
      showWebhookResponse: false,
      webhookResponse: ''
    }
  },
  methods: {
    cancelThemes() {
      this.formDialogCharge.data.custom_css = ''
      this.formDialogThemes.show = false
    },
    cancelCharge() {
      this.formDialogCharge.data.description = ''
      this.formDialogCharge.data.onchain = false
      this.onchainwallet = ''
      this.formDialogCharge.data.zeroconf = false
      this.formDialogCharge.data.lnbitswallet = ''
      this.formDialogCharge.data.time = null
      this.formDialogCharge.data.amount = null
      this.formDialogCharge.data.webhook = ''
      this.formDialogCharge.data.custom_css = ''
      this.formDialogCharge.data.completelink = ''
      this.formDialogCharge.show = false
    },

    getOnchainWalletName(walletId) {
      if (walletId?.startsWith('core:')) {
        const id = walletId.slice('core:'.length)
        const core = this.coreOnchainWallets.find(w => w.id === id)
        if (core) return `LNbits: ${core.name}`
        const wallet = this.g.user.wallets.find(w => w.id === id)
        return wallet ? wallet.name : 'unknown'
      }
      const wallet = this.walletLinks.find(w => w.id === walletId)
      if (!wallet) return 'unknown'
      return wallet.label
    },
    getLNbitsWalletName(walletId) {
      const wallet = this.g.user.walletOptions.find(w => w.value === walletId)
      if (!wallet) return 'unknown'
      return wallet.label
    },

    async openChargeDialog() {
      this.onchainwallet = ''
      this.formDialogCharge = {
        show: true,
        data: {
          description: '',
          custom_css: '',
          currency: 'satoshis',
          lnbits: false,
          onchain: false,
          zeroconf: false,
          fasttrack: false
        }
      }
      await this.discover()
    },
    async discover() {
      const [{wallets, currencies}, settings, chain] = await Promise.all([
        call('/wallets'),
        call('/settings/public'),
        call('/onchain-wallets')
      ])
      this.network = settings.network
      this.g.currencies = currencies
      this.g.user.wallets = wallets
      this.g.user.walletOptions = wallets.map(w => ({
        value: w.id,
        label: w.name
      }))
      this.coreOnchainWallets = chain.filter(w => w.network === this.network)
      this.coreOnchainWalletsLoaded = true
    },
    async loadWatchonly() {
      try {
        this.walletLinks = (await call('/watchonly')).map(w => ({
          id: w.id,
          label: w.title
        }))
      } catch (e) {
        error(e)
      }
    },
    createOnchainWallet() {
      return openPage('/wallet')
    },
    openOnchainWallet(id) {
      return openPage('/wallet?wal=' + encodeURIComponent(id))
    },
    async getCharges() {
      const rows = await allRows('/charges')
      this.chargeLinks = rows.map(c =>
        mapCharge(
          c,
          this.chargeLinks.find(old => old.id === c.id)
        )
      )
    },
    async getThemes() {
      this.themeLinks = await allRows('/themes')
      this.themeOptions = this.themeLinks.map(t => ({
        label: t.title,
        value: t.css_id
      }))
    },
    async updateSettings() {
      this.settings = await call('/settings', 'PUT', this.settings)
      this.showSettings = false
      await this.discover()
    },
    async resetSettings() {
      this.settings = await call('/settings', 'DELETE')
      await this.discover()
    },
    async sendFormDataCharge() {
      if (this.saving) return
      const data = {...this.formDialogCharge.data}
      data.lnbitswallet = data.lnbits ? data.lnbitswallet : null
      data.onchainwallet = data.onchain ? this.onchainwallet : null
      if (data.currency === 'satoshis') delete data.currency_amount
      else delete data.amount
      this.saving = true
      try {
        await call('/charge', 'POST', data)
        this.cancelCharge()
        await this.getCharges()
      } finally {
        this.saving = false
      }
    },
    updateformDialog(id) {
      this.formDialogThemes = {
        show: true,
        data: {...this.themeLinks.find(t => t.css_id === id)}
      }
    },
    async sendFormDataThemes() {
      const data = this.formDialogThemes.data
      await call(
        '/themes' + (data.css_id ? '/' + data.css_id : ''),
        'POST',
        data
      )
      this.formDialogThemes = {show: false, data: {custom_css: ''}}
      await this.getThemes()
    },
    deleteChargeLink(id) {
      this.$q
        .dialog({
          message: this.$t('satspay.delete_charge_confirm'),
          cancel: true
        })
        .onOk(async () => {
          try {
            await call('/charge/' + id, 'DELETE')
            await this.getCharges()
          } catch (e) {
            error(e)
          }
        })
    },
    deleteTheme(id) {
      this.$q
        .dialog({
          message: this.$t('satspay.delete_theme_confirm'),
          cancel: true
        })
        .onOk(async () => {
          try {
            await call('/themes/' + id, 'DELETE')
            await this.getThemes()
          } catch (e) {
            error(e)
          }
        })
    },
    sendWebhook(id) {
      this.$q
        .dialog({
          message:
            'I verified that the merchant did not receive this notification. Retry delivery?',
          cancel: true
        })
        .onOk(async () => {
          try {
            await call('/charge/webhook/' + id, 'POST', {
              confirmed_undelivered: true
            })
            await this.getCharges()
          } catch (e) {
            error(e)
          }
        })
    },
    async checkChargeBalance(id) {
      const charge = await call('/charge/balance/' + id, 'PUT')
      await this.getCharges()
      this.$q.notify({
        message: this.$t(
          charge.paid ? 'satspay.charge_paid' : 'satspay.charge_pending'
        ),
        type: charge.paid ? 'positive' : 'info'
      })
    },
    showWebhookResponseDialog(message) {
      this.webhookResponse = message
      this.showWebhookResponse = true
    },
    async exportchargeCSV() {
      const files = chargeFiles(this.chargesColumns, this.chargeLinks)
      for (const [index, file] of files.entries()) {
        const result = await request({
          action: 'ui.download_csv',
          filename:
            files.length === 1
              ? 'charges.csv'
              : 'charges-' + (index + 1) + '.csv',
          ...file
        })
        if (result?.cancelled) break
      }
    },
    async updateFiatRate(currency) {
      if (currency !== 'satoshis')
        this.fiatRates[currency] = (await call('/rate/' + currency)).rate
    }
  },
  async created() {
    const settings = await call('/settings').catch(() => null)
    if (settings) {
      this.settings = settings
      this.g.user.admin = true
      await this.getThemes()
    }
    await Promise.all([this.getCharges(), this.discover()])
  }
}
