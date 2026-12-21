const adminView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, toDisplayString: _toDisplayString, withCtx: _withCtx, createElementVNode: _createElementVNode, createElementBlock: _createElementBlock, createTextVNode: _createTextVNode, vShow: _vShow, withDirectives: _withDirectives, renderList: _renderList, Fragment: _Fragment, resolveDirective: _resolveDirective } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md" }
const _hoisted_2 = { class: "col-12 col-md-7 q-gutter-y-md" }
const _hoisted_3 = { class: "row items-center no-wrap q-mb-md" }
const _hoisted_4 = { class: "col" }
const _hoisted_5 = ["textContent"]
const _hoisted_6 = { class: "col q-pr-lg" }
const _hoisted_7 = { class: "col-auto" }
const _hoisted_8 = ["href", "textContent"]
const _hoisted_9 = ["href", "textContent"]
const _hoisted_10 = ["href", "textContent"]
const _hoisted_11 = ["href", "textContent"]
const _hoisted_12 = ["href", "textContent"]
const _hoisted_13 = { key: 0 }
const _hoisted_14 = { key: 1 }
const _hoisted_15 = ["textContent"]
const _hoisted_16 = ["textContent"]
const _hoisted_17 = ["textContent"]
const _hoisted_18 = ["textContent"]
const _hoisted_19 = ["href", "textContent"]
const _hoisted_20 = { style: {"padding":"12px"} }
const _hoisted_21 = ["textContent"]
const _hoisted_22 = ["textContent"]
const _hoisted_23 = ["textContent"]
const _hoisted_24 = ["textContent"]
const _hoisted_25 = { key: 0 }
const _hoisted_26 = ["textContent"]
const _hoisted_27 = ["textContent"]
const _hoisted_28 = { key: 1 }
const _hoisted_29 = ["textContent"]
const _hoisted_30 = ["textContent"]
const _hoisted_31 = { key: 2 }
const _hoisted_32 = ["textContent"]
const _hoisted_33 = ["href", "textContent"]
const _hoisted_34 = { key: 3 }
const _hoisted_35 = ["textContent"]
const _hoisted_36 = { key: 4 }
const _hoisted_37 = ["textContent"]
const _hoisted_38 = ["textContent"]
const _hoisted_39 = ["textContent"]
const _hoisted_40 = { class: "row" }
const _hoisted_41 = { class: "row items-center no-wrap q-mb-md" }
const _hoisted_42 = { class: "col" }
const _hoisted_43 = ["textContent"]
const _hoisted_44 = { class: "col-12 col-md-5 q-gutter-y-md" }
const _hoisted_45 = ["textContent"]
const _hoisted_46 = ["textContent"]
const _hoisted_47 = ["textContent"]
const _hoisted_48 = ["textContent"]
const _hoisted_49 = { class: "q-gutter-md" }
const _hoisted_50 = { class: "row q-col-gutter-sm" }
const _hoisted_51 = { class: "col" }
const _hoisted_52 = { class: "row" }
const _hoisted_53 = { class: "col" }
const _hoisted_54 = { key: 0 }
const _hoisted_55 = { key: 1 }
const _hoisted_56 = { class: "col" }
const _hoisted_57 = { key: 4 }
const _hoisted_58 = ["textContent"]
const _hoisted_59 = {
  key: 6,
  class: "row"
}
const _hoisted_60 = { class: "col" }
const _hoisted_61 = { class: "row q-mt-lg" }
const _hoisted_62 = { class: "q-gutter-md" }
const _hoisted_63 = { class: "row q-mt-lg" }
const _hoisted_64 = { class: "row q-mt-lg" }
const _hoisted_65 = { class: "q-gutter-md" }
const _hoisted_66 = { class: "row" }

return function render(_ctx, _cache) {
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_menu = _resolveComponent("q-menu")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_badge = _resolveComponent("q-badge")
  const _component_q_linear_progress = _resolveComponent("q-linear-progress")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_checkbox = _resolveComponent("q-checkbox")
  const _component_q_banner = _resolveComponent("q-banner")
  const _component_q_item_label = _resolveComponent("q-item-label")
  const _component_q_toggle = _resolveComponent("q-toggle")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _directive_ripple = _resolveDirective("ripple")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock(_Fragment, null, [
    _createElementVNode("div", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _createVNode(_component_q_card, null, {
          default: _withCtx(() => [
            _createVNode(_component_q_card_section, null, {
              default: _withCtx(() => [
                _createVNode(_component_q_btn, {
                  unelevated: "",
                  color: "primary",
                  label: _ctx.$t('satspay.new_charge'),
                  onClick: _ctx.openChargeDialog
                }, null, 8 /* PROPS */, ["label", "onClick"]),
                (_ctx.g.user.admin)
                  ? (_openBlock(), _createBlock(_component_q_btn, {
                      key: 0,
                      unelevated: "",
                      color: "primary",
                      class: "q-ml-md",
                      label: _ctx.$t('satspay.new_css_theme'),
                      onClick: $event => (_ctx.formDialogThemes.show = true)
                    }, null, 8 /* PROPS */, ["label", "onClick"]))
                  : (_openBlock(), _createBlock(_component_q_btn, {
                      key: 1,
                      disable: "",
                      unelevated: "",
                      color: "primary",
                      class: "q-ml-md",
                      label: _ctx.$t('satspay.new_css_theme'),
                      onClick: $event => (_ctx.formDialogThemes.show = true)
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_tooltip, {
                          textContent: _toDisplayString(_ctx.$t('satspay.css_admin_only'))
                        }, null, 8 /* PROPS */, ["textContent"])
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["label", "onClick"])),
                (_ctx.g.user.admin)
                  ? (_openBlock(), _createBlock(_component_q_btn, {
                      key: 2,
                      unelevated: "",
                      color: "primary",
                      icon: "settings",
                      "aria-label": "Settings",
                      onClick: $event => (_ctx.showSettings=true),
                      class: "float-right checkout-settings"
                    }, null, 8 /* PROPS */, ["onClick"]))
                  : _createCommentVNode("v-if", true)
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }),
        _createVNode(_component_q_card, null, {
          default: _withCtx(() => [
            _createVNode(_component_q_card_section, null, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_3, [
                  _createElementVNode("div", _hoisted_4, [
                    _createElementVNode("h5", {
                      class: "text-subtitle1 q-my-none",
                      textContent: _toDisplayString(_ctx.$t('satspay.charges'))
                    }, null, 8 /* PROPS */, _hoisted_5)
                  ]),
                  _createElementVNode("div", _hoisted_6, [
                    _createVNode(_component_q_input, {
                      borderless: "",
                      dense: "",
                      debounce: "300",
                      modelValue: _ctx.filter,
                      "onUpdate:modelValue": $event => ((_ctx.filter) = $event),
                      placeholder: _ctx.$t('satspay.search'),
                      class: "float-right checkout-settings"
                    }, {
                      append: _withCtx(() => [
                        _createVNode(_component_q_icon, { name: "search" })
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ]),
                  _createElementVNode("div", _hoisted_7, [
                    _createVNode(_component_q_btn, {
                      outline: "",
                      color: "grey",
                      label: "..."
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_menu, { "auto-close": "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_list, { style: {"min-width":"100px"} }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_item, { clickable: "" }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_item_section, {
                                      onClick: _ctx.exportchargeCSV,
                                      textContent: _toDisplayString(_ctx.$t('satspay.export_csv'))
                                    }, null, 8 /* PROPS */, ["onClick", "textContent"])
                                  ]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    })
                  ])
                ]),
                _createVNode(_component_q_table, {
                  flat: "",
                  dense: "",
                  rows: _ctx.chargeLinks,
                  "row-key": "id",
                  columns: _ctx.chargesColumns,
                  pagination: _ctx.chargesTable.pagination,
                  "onUpdate:pagination": $event => ((_ctx.chargesTable.pagination) = $event),
                  filter: _ctx.filter
                }, {
                  header: _withCtx((props) => [
                    _createVNode(_component_q_tr, { props: props }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_th, { "auto-width": "" }),
                        _createVNode(_component_q_th, {
                          "auto-width": "",
                          textContent: _toDisplayString(_ctx.$t('satspay.status'))
                        }, null, 8 /* PROPS */, ["textContent"]),
                        _createVNode(_component_q_th, {
                          "auto-width": "",
                          textContent: _toDisplayString(_ctx.$t('satspay.title'))
                        }, null, 8 /* PROPS */, ["textContent"]),
                        _createVNode(_component_q_th, {
                          "auto-width": "",
                          textContent: _toDisplayString(_ctx.$t('satspay.time_left'))
                        }, null, 8 /* PROPS */, ["textContent"]),
                        _createVNode(_component_q_th, {
                          "auto-width": "",
                          textContent: _toDisplayString(_ctx.$t('satspay.amount'))
                        }, null, 8 /* PROPS */, ["textContent"]),
                        _createVNode(_component_q_th, {
                          "auto-width": "",
                          textContent: _toDisplayString(_ctx.$t('satspay.balance'))
                        }, null, 8 /* PROPS */, ["textContent"]),
                        _createVNode(_component_q_th, {
                          "auto-width": "",
                          textContent: _toDisplayString(_ctx.$t('satspay.pending'))
                        }, null, 8 /* PROPS */, ["textContent"]),
                        _createVNode(_component_q_th, {
                          "auto-width": "",
                          textContent: _toDisplayString(_ctx.$t('satspay.onchain_address'))
                        }, null, 8 /* PROPS */, ["textContent"]),
                        _createVNode(_component_q_th, { "auto-width": "" })
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["props"])
                  ]),
                  body: _withCtx((props) => [
                    _createVNode(_component_q_tr, { props: props }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_td, { "auto-width": "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_btn, {
                              size: "sm",
                              color: "primary",
                              round: "",
                              dense: "",
                              onClick: $event => (props.row.expanded = !props.row.expanded),
                              icon: props.row.expanded ? 'remove' : 'add'
                            }, null, 8 /* PROPS */, ["onClick", "icon"])
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */),
                        _createVNode(_component_q_td, { "auto-width": "" }, {
                          default: _withCtx(() => [
                            (
                      props.row.time_elapsed &&
                      props.row.balance < props.row.amount
                    )
                              ? (_openBlock(), _createBlock(_component_q_badge, {
                                  key: 0,
                                  outline: "",
                                  color: "primary"
                                }, {
                                  default: _withCtx(() => [
                                    _createElementVNode("a", {
                                      href: props.row.displayUrl,
                                      target: "_blank",
                                      style: {"color":"unset","text-decoration":"none"},
                                      textContent: _toDisplayString(_ctx.$t('satspay.expired'))
                                    }, null, 8 /* PROPS */, _hoisted_8)
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */))
                              : (props.row.balance >= props.row.amount)
                                ? (_openBlock(), _createBlock(_component_q_badge, {
                                    key: 1,
                                    outline: "",
                                    color: "primary"
                                  }, {
                                    default: _withCtx(() => [
                                      _createElementVNode("a", {
                                        href: props.row.displayUrl,
                                        target: "_blank",
                                        style: {"color":"unset","text-decoration":"none"},
                                        textContent: _toDisplayString(_ctx.$t('satspay.paid'))
                                      }, null, 8 /* PROPS */, _hoisted_9)
                                    ]),
                                    _: 2 /* DYNAMIC */
                                  }, 1024 /* DYNAMIC_SLOTS */))
                                : (props.row.timeSecondsLeft <= 0)
                                  ? (_openBlock(), _createBlock(_component_q_badge, {
                                      key: 2,
                                      outline: "",
                                      color: "primary"
                                    }, {
                                      default: _withCtx(() => [
                                        _createElementVNode("a", {
                                          href: props.row.displayUrl,
                                          target: "_blank",
                                          style: {"color":"unset","text-decoration":"none"},
                                          textContent: _toDisplayString(_ctx.$t('satspay.expired'))
                                        }, null, 8 /* PROPS */, _hoisted_10)
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1024 /* DYNAMIC_SLOTS */))
                                  : (_openBlock(), _createBlock(_component_q_badge, {
                                      key: 3,
                                      outline: "",
                                      color: "primary"
                                    }, {
                                      default: _withCtx(() => [
                                        _createElementVNode("a", {
                                          href: props.row.displayUrl,
                                          target: "_blank",
                                          style: {"color":"unset","text-decoration":"none"},
                                          textContent: _toDisplayString(_ctx.$t('satspay.waiting'))
                                        }, null, 8 /* PROPS */, _hoisted_11)
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1024 /* DYNAMIC_SLOTS */))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */),
                        _createVNode(_component_q_td, {
                          key: "name",
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createElementVNode("a", {
                              href: props.row.displayUrl,
                              target: "_blank",
                              style: {"color":"unset","text-decoration":"none"},
                              textContent: _toDisplayString(props.row.name || props.row.description)
                            }, null, 8 /* PROPS */, _hoisted_12)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                        _createVNode(_component_q_td, {
                          key: "timeLeft",
                          props: props
                        }, {
                          default: _withCtx(() => [
                            (props.row.paid)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_13, [
                                  _createVNode(_component_q_linear_progress, { value: 1 })
                                ]))
                              : (_openBlock(), _createElementBlock("div", _hoisted_14, [
                                  _createElementVNode("div", {
                                    textContent: _toDisplayString(props.row.timeLeft)
                                  }, null, 8 /* PROPS */, _hoisted_15),
                                  _createVNode(_component_q_linear_progress, {
                                    modelValue: props.row.progress,
                                    "onUpdate:modelValue": $event => ((props.row.progress) = $event),
                                    color: "secondary"
                                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                                ]))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                        _createVNode(_component_q_td, {
                          key: "amount",
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createElementVNode("div", {
                              textContent: _toDisplayString(props.row.amount)
                            }, null, 8 /* PROPS */, _hoisted_16)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                        _createVNode(_component_q_td, {
                          key: "balance",
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createElementVNode("div", {
                              textContent: _toDisplayString(props.row.balance)
                            }, null, 8 /* PROPS */, _hoisted_17)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                        _createVNode(_component_q_td, {
                          key: "pending",
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createElementVNode("div", {
                              textContent: _toDisplayString(props.row.pending ? props.row.pending : '')
                            }, null, 8 /* PROPS */, _hoisted_18)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                        _createVNode(_component_q_td, {
                          key: "onchain address",
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createElementVNode("a", {
                              class: "text-secondary",
                              href: props.row.displayUrl,
                              target: "_blank",
                              style: {"color":"unset","text-decoration":"none"},
                              textContent: _toDisplayString(props.row.onchainaddress)
                            }, null, 8 /* PROPS */, _hoisted_19)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                      ]),
                      _: 2 /* DYNAMIC */
                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                    _withDirectives(_createVNode(_component_q_tr, { props: props }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_td, { colspan: "100%" }, {
                          default: _withCtx(() => [
                            _createElementVNode("div", _hoisted_20, [
                              _createElementVNode("div", null, [
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(_ctx.$t('satspay.id'))
                                }, null, 8 /* PROPS */, _hoisted_21),
                                _cache[0] || (_cache[0] = _createTextVNode(": ", -1 /* CACHED */)),
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(props.row.id)
                                }, null, 8 /* PROPS */, _hoisted_22)
                              ]),
                              _createElementVNode("div", null, [
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(_ctx.$t('satspay.description'))
                                }, null, 8 /* PROPS */, _hoisted_23),
                                _cache[1] || (_cache[1] = _createTextVNode(": ", -1 /* CACHED */)),
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(props.row.description)
                                }, null, 8 /* PROPS */, _hoisted_24)
                              ]),
                              (props.row.onchainwallet)
                                ? (_openBlock(), _createElementBlock("div", _hoisted_25, [
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(_ctx.$t('satspay.onchain_wallet'))
                                    }, null, 8 /* PROPS */, _hoisted_26),
                                    _cache[2] || (_cache[2] = _createTextVNode(": ", -1 /* CACHED */)),
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(_ctx.getOnchainWalletName(props.row.onchainwallet))
                                    }, null, 8 /* PROPS */, _hoisted_27)
                                  ]))
                                : _createCommentVNode("v-if", true),
                              (props.row.lnbitswallet)
                                ? (_openBlock(), _createElementBlock("div", _hoisted_28, [
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(_ctx.$t('satspay.lnbits_wallet'))
                                    }, null, 8 /* PROPS */, _hoisted_29),
                                    _cache[3] || (_cache[3] = _createTextVNode(": ", -1 /* CACHED */)),
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(_ctx.getLNbitsWalletName(props.row.lnbitswallet))
                                    }, null, 8 /* PROPS */, _hoisted_30)
                                  ]))
                                : _createCommentVNode("v-if", true),
                              (
                        props.row.completelink
                      )
                                ? (_openBlock(), _createElementBlock("div", _hoisted_31, [
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(_ctx.$t('satspay.completed_link'))
                                    }, null, 8 /* PROPS */, _hoisted_32),
                                    _cache[4] || (_cache[4] = _createTextVNode(": ", -1 /* CACHED */)),
                                    _createElementVNode("a", {
                                      class: "text-secondary",
                                      href: props.row.completelink,
                                      target: "_blank",
                                      style: {"color":"unset","text-decoration":"none"},
                                      textContent: _toDisplayString(
                          props.row.completelinktext || props.row.completelink
                        )
                                    }, null, 8 /* PROPS */, _hoisted_33)
                                  ]))
                                : _createCommentVNode("v-if", true),
                              (props.row.webhook)
                                ? (_openBlock(), _createElementBlock("div", _hoisted_34, [
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(_ctx.$t('satspay.webhook'))
                                    }, null, 8 /* PROPS */, _hoisted_35),
                                    _cache[5] || (_cache[5] = _createTextVNode(": ", -1 /* CACHED */)),
                                    _cache[6] || (_cache[6] = _createElementVNode("span", null, "Configured", -1 /* CACHED */))
                                  ]))
                                : _createCommentVNode("v-if", true),
                              (props.row.webhook)
                                ? (_openBlock(), _createElementBlock("div", _hoisted_36, [
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(_ctx.$t('satspay.webhook_response'))
                                    }, null, 8 /* PROPS */, _hoisted_37),
                                    _cache[7] || (_cache[7] = _createTextVNode(": ", -1 /* CACHED */)),
                                    (
                          props.row.extra && props.row.extra.webhook_message
                        )
                                      ? (_openBlock(), _createBlock(_component_q_badge, {
                                          key: 0,
                                          onClick: $event => (
                          _ctx.showWebhookResponseDialog(
                            props.row.extra.webhook_message
                          )
                        ),
                                          color: "blue",
                                          class: "cursor-pointer"
                                        }, {
                                          default: _withCtx(() => [
                                            _createElementVNode("span", {
                                              textContent: _toDisplayString(props.row.extra.webhook_message)
                                            }, null, 8 /* PROPS */, _hoisted_38)
                                          ]),
                                          _: 2 /* DYNAMIC */
                                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["onClick"]))
                                      : (_openBlock(), _createElementBlock("span", {
                                          key: 1,
                                          textContent: _toDisplayString(_ctx.$t('satspay.no_response_yet'))
                                        }, null, 8 /* PROPS */, _hoisted_39))
                                  ]))
                                : _createCommentVNode("v-if", true),
                              _createElementVNode("div", _hoisted_40, [
                                _createVNode(_component_q_btn, {
                                  unelevated: "",
                                  outline: "",
                                  type: "a",
                                  href: props.row.displayUrl,
                                  target: "_blank",
                                  class: "float-left q-mr-md q-mt-md",
                                  label: _ctx.$t('satspay.details')
                                }, null, 8 /* PROPS */, ["href", "label"]),
                                (!props.row.paid)
                                  ? (_openBlock(), _createBlock(_component_q_btn, {
                                      key: 0,
                                      unelevated: "",
                                      outline: "",
                                      icon: "refresh",
                                      onClick: $event => (_ctx.checkChargeBalance(props.row.id)),
                                      class: "float-left q-mr-md q-mt-md",
                                      label: _ctx.$t('satspay.check_charge_balance')
                                    }, null, 8 /* PROPS */, ["onClick", "label"]))
                                  : _createCommentVNode("v-if", true),
                                (['unknown','failed'].includes(props.row.delivery))
                                  ? (_openBlock(), _createBlock(_component_q_btn, {
                                      key: 1,
                                      unelevated: "",
                                      outline: "",
                                      icon: "refresh",
                                      onClick: $event => (_ctx.sendWebhook(props.row.id)),
                                      class: "float-left q-mr-md q-mt-md",
                                      label: _ctx.$t('satspay.resend_webhook')
                                    }, null, 8 /* PROPS */, ["onClick", "label"]))
                                  : _createCommentVNode("v-if", true),
                                _createVNode(_component_q_btn, {
                                  unelevated: "",
                                  color: "pink",
                                  icon: "cancel",
                                  onClick: $event => (_ctx.deleteChargeLink(props.row.id)),
                                  class: "float-left q-mr-md q-mt-md",
                                  label: _ctx.$t('satspay.delete')
                                }, null, 8 /* PROPS */, ["onClick", "label"])
                              ])
                            ])
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */)
                      ]),
                      _: 2 /* DYNAMIC */
                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]), [
                      [_vShow, props.row.expanded]
                    ])
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination", "filter"])
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }),
        (_ctx.g.user.admin)
          ? (_openBlock(), _createBlock(_component_q_card, { key: 0 }, {
              default: _withCtx(() => [
                _createVNode(_component_q_card_section, null, {
                  default: _withCtx(() => [
                    _createElementVNode("div", _hoisted_41, [
                      _createElementVNode("div", _hoisted_42, [
                        _createElementVNode("h5", {
                          class: "text-subtitle1 q-my-none",
                          textContent: _toDisplayString(_ctx.$t('satspay.themes'))
                        }, null, 8 /* PROPS */, _hoisted_43)
                      ])
                    ]),
                    _createVNode(_component_q_table, {
                      dense: "",
                      flat: "",
                      rows: _ctx.themeLinks,
                      "row-key": "id",
                      columns: _ctx.customCSSColumns,
                      pagination: _ctx.customCSSTable.pagination,
                      "onUpdate:pagination": $event => ((_ctx.customCSSTable.pagination) = $event)
                    }, {
                      header: _withCtx((props) => [
                        _createVNode(_component_q_tr, { props: props }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_th, { "auto-width": "" }),
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                              return (_openBlock(), _createBlock(_component_q_th, {
                                key: col.name,
                                props: props,
                                textContent: _toDisplayString(col.label)
                              }, null, 8 /* PROPS */, ["props", "textContent"]))
                            }), 128 /* KEYED_FRAGMENT */))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                      ]),
                      body: _withCtx((props) => [
                        _createVNode(_component_q_tr, { props: props }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_td, { "auto-width": "" }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_btn, {
                                  flat: "",
                                  dense: "",
                                  size: "xs",
                                  onClick: $event => (_ctx.updateformDialog(props.row.css_id)),
                                  icon: "edit",
                                  color: "light-blue"
                                }, null, 8 /* PROPS */, ["onClick"]),
                                _createVNode(_component_q_btn, {
                                  flat: "",
                                  dense: "",
                                  size: "xs",
                                  onClick: $event => (_ctx.deleteTheme(props.row.css_id)),
                                  icon: "cancel",
                                  color: "pink"
                                }, null, 8 /* PROPS */, ["onClick"])
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */),
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                              return (_openBlock(), _createBlock(_component_q_td, {
                                key: col.name,
                                props: props,
                                textContent: _toDisplayString(col.value)
                              }, null, 8 /* PROPS */, ["props", "textContent"]))
                            }), 128 /* KEYED_FRAGMENT */))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination"])
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _createElementVNode("div", _hoisted_44, [
        _createVNode(_component_q_card, null, {
          default: _withCtx(() => [
            _createVNode(_component_q_card_section, null, {
              default: _withCtx(() => [
                _createElementVNode("h6", {
                  class: "text-subtitle1 q-my-none",
                  textContent: _toDisplayString(_ctx.$t('satspay.extension_title'))
                }, null, 8 /* PROPS */, _hoisted_45)
              ]),
              _: 1 /* STABLE */
            }),
            _createVNode(_component_q_separator),
            _createVNode(_component_q_card_section, null, {
              default: _withCtx(() => [
                _createElementVNode("p", null, [
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.$t('satspay.extension_desc'))
                  }, null, 8 /* PROPS */, _hoisted_46),
                  _cache[8] || (_cache[8] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.$t('satspay.extension_warning'))
                  }, null, 8 /* PROPS */, _hoisted_47),
                  _cache[9] || (_cache[9] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _cache[10] || (_cache[10] = _createElementVNode("small", null, [
                    _createTextVNode(" Created by, "),
                    _createElementVNode("a", {
                      class: "text-secondary",
                      href: "https://github.com/benarc"
                    }, "Ben Arc"),
                    _createTextVNode(", "),
                    _createElementVNode("a", {
                      class: "text-secondary",
                      target: "_blank",
                      href: "https://github.com/motorina0"
                    }, "motorina0")
                  ], -1 /* CACHED */))
                ]),
                _createElementVNode("a", {
                  class: "text-secondary",
                  target: "_blank",
                  href: "/docs#/checkout",
                  textContent: _toDisplayString(_ctx.$t('satspay.swagger_docs'))
                }, null, 8 /* PROPS */, _hoisted_48)
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _createVNode(_component_q_dialog, {
        modelValue: _ctx.formDialogCharge.show,
        "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.show) = $event),
        position: "top"
      }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card" }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_49, [
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.formDialogCharge.data.name,
                  "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.name) = $event),
                  modelModifiers: { trim: true },
                  type: "text",
                  label: _ctx.$t('satspay.charge_title_label')
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.formDialogCharge.data.description,
                  "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.description) = $event),
                  modelModifiers: { trim: true },
                  type: "text",
                  label: _ctx.$t('satspay.charge_description_label')
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
                _createElementVNode("div", _hoisted_50, [
                  _createElementVNode("div", _hoisted_51, [
                    _createVNode(_component_q_select, {
                      dense: "",
                      options: _ctx.currencies,
                      modelValue: _ctx.formDialogCharge.data.currency,
                      "onUpdate:modelValue": [$event => ((_ctx.formDialogCharge.data.currency) = $event), _ctx.updateFiatRate],
                      "display-value": _ctx.formDialogCharge.data.currency || 'satoshis',
                      label: _ctx.$t('satspay.currency'),
                      hint:
                  _ctx.$t('satspay.converted_to_satoshis') +
                  ' ' +
                  (_ctx.formDialogCharge.data.currency &&
                  _ctx.fiatRates[_ctx.formDialogCharge.data.currency]
                    ? `Currently 1 ${_ctx.formDialogCharge.data.currency} = ${_ctx.fiatRates[_ctx.formDialogCharge.data.currency]} ${_ctx.g.denomination}`
                    : '')

                    }, null, 8 /* PROPS */, ["options", "modelValue", "onUpdate:modelValue", "display-value", "label", "hint"])
                  ])
                ]),
                (_ctx.formDialogCharge.data.currency === 'satoshis')
                  ? (_openBlock(), _createBlock(_component_q_input, {
                      key: 0,
                      filled: "",
                      dense: "",
                      modelValue: _ctx.formDialogCharge.data.amount,
                      "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.amount) = $event),
                      modelModifiers: { trim: true },
                      type: "number",
                      label: _ctx.$t('satspay.amount_sats')
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]))
                  : _createCommentVNode("v-if", true),
                (_ctx.formDialogCharge.data.currency !== 'satoshis')
                  ? (_openBlock(), _createBlock(_component_q_input, {
                      key: 1,
                      filled: "",
                      dense: "",
                      modelValue: _ctx.formDialogCharge.data.currency_amount,
                      "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.currency_amount) = $event),
                      modelModifiers: { trim: true },
                      type: "number",
                      label:
              _ctx.$t('satspay.amount_currency', {
                currency: _ctx.formDialogCharge.data.currency
              })
            ,
                      step: "0.01"
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]))
                  : _createCommentVNode("v-if", true),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.formDialogCharge.data.time,
                  "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.time) = $event),
                  modelModifiers: { trim: true },
                  type: "number",
                  max: "1440",
                  label: _ctx.$t('satspay.mins_valid')
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
                _createElementVNode("div", _hoisted_52, [
                  _createElementVNode("div", _hoisted_53, [
                    (_ctx.onchainWalletOptions.length > 0)
                      ? (_openBlock(), _createElementBlock("div", _hoisted_54, [
                          _createVNode(_component_q_checkbox, {
                            modelValue: _ctx.formDialogCharge.data.onchain,
                            "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.onchain) = $event),
                            label: _ctx.$t('satspay.onchain')
                          }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"])
                        ]))
                      : (_openBlock(), _createElementBlock("div", _hoisted_55, [
                          _createVNode(_component_q_checkbox, {
                            "model-value": false,
                            label: _ctx.$t('satspay.onchain'),
                            disabled: ""
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, {
                                textContent: _toDisplayString(_ctx.$t('satspay.onchain_wallet_tooltip'))
                              }, null, 8 /* PROPS */, ["textContent"])
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["label"])
                        ]))
                  ]),
                  _createElementVNode("div", _hoisted_56, [
                    _createVNode(_component_q_checkbox, {
                      modelValue: _ctx.formDialogCharge.data.lnbits,
                      "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.lnbits) = $event),
                      label: _ctx.$t('satspay.lnbits_wallet_label')
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"])
                  ])
                ]),
                (_ctx.coreOnchainWalletsLoaded && _ctx.coreOnchainWallets.length === 0)
                  ? (_openBlock(), _createBlock(_component_q_btn, {
                      key: 2,
                      flat: "",
                      dense: "",
                      color: "primary",
                      class: "q-mt-sm",
                      label: _ctx.$t('satspay.create_onchain_wallet'),
                      onClick: _ctx.createOnchainWallet
                    }, null, 8 /* PROPS */, ["label", "onClick"]))
                  : _createCommentVNode("v-if", true),
                (!_ctx.walletLinks.length)
                  ? (_openBlock(), _createBlock(_component_q_btn, {
                      key: 3,
                      dense: "",
                      flat: "",
                      color: "primary",
                      label: "Load WASM Watchonly wallets",
                      onClick: _ctx.loadWatchonly
                    }, null, 8 /* PROPS */, ["onClick"]))
                  : _createCommentVNode("v-if", true),
                (_ctx.formDialogCharge.data.onchain)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_57, [
                      _createVNode(_component_q_select, {
                        filled: "",
                        dense: "",
                        "emit-value": "",
                        "map-options": "",
                        modelValue: _ctx.onchainwallet,
                        "onUpdate:modelValue": $event => ((_ctx.onchainwallet) = $event),
                        options: _ctx.onchainWalletOptions,
                        label: _ctx.$t('satspay.onchain_wallet')
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options", "label"]),
                      (_ctx.selectedCoreWalletNotReady)
                        ? (_openBlock(), _createBlock(_component_q_banner, {
                            key: 0,
                            dense: "",
                            class: "bg-orange-2 text-orange-9 q-mt-sm"
                          }, {
                            default: _withCtx(() => [
                              _createElementVNode("div", {
                                textContent: _toDisplayString(
                  _ctx.selectedCoreWallet.status === 'setup'
                    ? _ctx.$t('satspay.onchain_wallet_setup_required')
                    : _ctx.$t('satspay.onchain_wallet_backup_required')
                )
                              }, null, 8 /* PROPS */, _hoisted_58),
                              _createVNode(_component_q_btn, {
                                flat: "",
                                dense: "",
                                color: "primary",
                                label:
                  _ctx.selectedCoreWallet.status === 'setup'
                    ? _ctx.$t('satspay.setup_onchain_wallet')
                    : _ctx.$t('satspay.backup_onchain_wallet')
                ,
                                onClick: $event => (_ctx.openOnchainWallet(_ctx.selectedCoreWallet.id))
                              }, null, 8 /* PROPS */, ["label", "onClick"])
                            ]),
                            _: 1 /* STABLE */
                          }))
                        : _createCommentVNode("v-if", true),
                      (!_ctx.formDialogCharge.data.fasttrack)
                        ? _withDirectives((_openBlock(), _createBlock(_component_q_item, {
                            key: 1,
                            tag: "label"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_item_section, {
                                avatar: "",
                                top: ""
                              }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_checkbox, {
                                    modelValue: _ctx.formDialogCharge.data.zeroconf,
                                    "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.zeroconf) = $event)
                                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                                ]),
                                _: 1 /* STABLE */
                              }),
                              _createVNode(_component_q_item_section, null, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_item_label, {
                                    textContent: _toDisplayString(_ctx.$t('satspay.zeroconf_label'))
                                  }, null, 8 /* PROPS */, ["textContent"]),
                                  _createVNode(_component_q_item_label, {
                                    caption: "",
                                    textContent: _toDisplayString(_ctx.$t('satspay.zeroconf_desc'))
                                  }, null, 8 /* PROPS */, ["textContent"])
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })), [
                            [_directive_ripple]
                          ])
                        : _createCommentVNode("v-if", true),
                      (!_ctx.formDialogCharge.data.zeroconf)
                        ? _withDirectives((_openBlock(), _createBlock(_component_q_item, {
                            key: 2,
                            tag: "label"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_item_section, {
                                avatar: "",
                                top: ""
                              }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_checkbox, {
                                    modelValue: _ctx.formDialogCharge.data.fasttrack,
                                    "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.fasttrack) = $event)
                                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                                ]),
                                _: 1 /* STABLE */
                              }),
                              _createVNode(_component_q_item_section, null, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_item_label, {
                                    textContent: _toDisplayString(_ctx.$t('satspay.fasttrack_label'))
                                  }, null, 8 /* PROPS */, ["textContent"]),
                                  _createVNode(_component_q_item_label, {
                                    caption: "",
                                    textContent: _toDisplayString(_ctx.$t('satspay.fasttrack_desc'))
                                  }, null, 8 /* PROPS */, ["textContent"])
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })), [
                            [_directive_ripple]
                          ])
                        : _createCommentVNode("v-if", true)
                    ]))
                  : _createCommentVNode("v-if", true),
                (_ctx.formDialogCharge.data.lnbits)
                  ? (_openBlock(), _createBlock(_component_q_select, {
                      key: 5,
                      filled: "",
                      dense: "",
                      "emit-value": "",
                      modelValue: _ctx.formDialogCharge.data.lnbitswallet,
                      "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.lnbitswallet) = $event),
                      options: _ctx.g.user.walletOptions,
                      label: _ctx.$t('satspay.wallet')
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options", "label"]))
                  : _createCommentVNode("v-if", true),
                _createVNode(_component_q_toggle, {
                  modelValue: _ctx.showAdvanced,
                  "onUpdate:modelValue": $event => ((_ctx.showAdvanced) = $event),
                  label: _ctx.$t('satspay.show_advanced')
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
                (_ctx.showAdvanced)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_59, [
                      _createElementVNode("div", _hoisted_60, [
                        _createVNode(_component_q_input, {
                          filled: "",
                          dense: "",
                          modelValue: _ctx.formDialogCharge.data.webhook,
                          "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.webhook) = $event),
                          modelModifiers: { trim: true },
                          type: "url",
                          label: _ctx.$t('satspay.webhook_url'),
                          class: "q-mt-lg"
                        }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
                        _createVNode(_component_q_input, {
                          filled: "",
                          dense: "",
                          modelValue: _ctx.formDialogCharge.data.completelink,
                          "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.completelink) = $event),
                          modelModifiers: { trim: true },
                          type: "url",
                          label: _ctx.$t('satspay.completed_btn_url'),
                          class: "q-mt-lg"
                        }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
                        _createVNode(_component_q_input, {
                          filled: "",
                          dense: "",
                          modelValue: _ctx.formDialogCharge.data.completelinktext,
                          "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.completelinktext) = $event),
                          modelModifiers: { trim: true },
                          type: "text",
                          label: _ctx.$t('satspay.completed_btn_text'),
                          class: "q-mt-lg"
                        }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
                        _createVNode(_component_q_select, {
                          filled: "",
                          dense: "",
                          "emit-value": "",
                          modelValue: _ctx.formDialogCharge.data.custom_css,
                          "onUpdate:modelValue": $event => ((_ctx.formDialogCharge.data.custom_css) = $event),
                          options: _ctx.themeOptions,
                          label: _ctx.$t('satspay.custom_css_theme'),
                          class: "q-mt-lg"
                        }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options", "label"])
                      ])
                    ]))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("div", _hoisted_61, [
                  _createVNode(_component_q_btn, {
                    unelevated: "",
                    color: "primary",
                    disable:
                _ctx.formDialogCharge.data.time == null ||
                (_ctx.formDialogCharge.data.amount == null &&
                  _ctx.formDialogCharge.data.currency_amount == null) ||
                (_ctx.formDialogCharge.data.onchain &&
                  (!_ctx.onchainwallet || _ctx.selectedCoreWalletNotReady))
              ,
                    loading: _ctx.saving,
                    onClick: _ctx.sendFormDataCharge,
                    label: _ctx.$t('satspay.create_charge')
                  }, null, 8 /* PROPS */, ["disable", "loading", "onClick", "label"]),
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto",
                    onClick: _ctx.cancelCharge,
                    label: _ctx.$t('satspay.cancel')
                  }, null, 8 /* PROPS */, ["onClick", "label"])
                ])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
      _createVNode(_component_q_dialog, {
        modelValue: _ctx.formDialogThemes.show,
        "onUpdate:modelValue": $event => ((_ctx.formDialogThemes.show) = $event),
        position: "top"
      }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card" }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_62, [
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.formDialogThemes.data.title,
                  "onUpdate:modelValue": $event => ((_ctx.formDialogThemes.data.title) = $event),
                  modelModifiers: { trim: true },
                  type: "text",
                  label: _ctx.$t('satspay.theme_title')
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.formDialogThemes.data.custom_css,
                  "onUpdate:modelValue": $event => ((_ctx.formDialogThemes.data.custom_css) = $event),
                  modelModifiers: { trim: true },
                  type: "textarea",
                  label: _ctx.$t('satspay.custom_css')
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
                _createElementVNode("div", _hoisted_63, [
                  (_ctx.formDialogThemes.data.css_id)
                    ? (_openBlock(), _createBlock(_component_q_btn, {
                        key: 0,
                        unelevated: "",
                        color: "primary",
                        loading: _ctx.saving,
                        onClick: _ctx.sendFormDataThemes,
                        label: _ctx.$t('satspay.update_css_theme')
                      }, null, 8 /* PROPS */, ["loading", "onClick", "label"]))
                    : (_openBlock(), _createBlock(_component_q_btn, {
                        key: 1,
                        unelevated: "",
                        color: "primary",
                        loading: _ctx.saving,
                        onClick: _ctx.sendFormDataThemes,
                        label: _ctx.$t('satspay.save_css_theme')
                      }, null, 8 /* PROPS */, ["loading", "onClick", "label"])),
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto",
                    onClick: _ctx.cancelThemes,
                    label: _ctx.$t('satspay.cancel')
                  }, null, 8 /* PROPS */, ["onClick", "label"])
                ])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
      _createVNode(_component_q_dialog, {
        modelValue: _ctx.showWebhookResponse,
        "onUpdate:modelValue": $event => ((_ctx.showWebhookResponse) = $event),
        position: "top"
      }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                readonly: "",
                modelValue: _ctx.webhookResponse,
                "onUpdate:modelValue": $event => ((_ctx.webhookResponse) = $event),
                modelModifiers: { trim: true },
                type: "textarea",
                label: _ctx.$t('satspay.response')
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "label"]),
              _createElementVNode("div", _hoisted_64, [
                _withDirectives(_createVNode(_component_q_btn, {
                  flat: "",
                  color: "grey",
                  class: "q-ml-auto",
                  label: _ctx.$t('satspay.close')
                }, null, 8 /* PROPS */, ["label"]), [
                  [_directive_close_popup]
                ])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.showSettings,
      "onUpdate:modelValue": $event => ((_ctx.showSettings) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg lnbits__dialog-card" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_65, [
              _cache[11] || (_cache[11] = _createElementVNode("h6", { class: "q-my-xs" }, "Checkout settings", -1 /* CACHED */)),
              _createVNode(_component_q_select, {
                filled: "",
                dense: "",
                modelValue: _ctx.settings.network,
                "onUpdate:modelValue": $event => ((_ctx.settings.network) = $event),
                options: ['Mainnet','Testnet','Testnet4'],
                label: "Network"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.settings.mempool_url,
                "onUpdate:modelValue": $event => ((_ctx.settings.mempool_url) = $event),
                label: "Mempool URL",
                hint: "Use an approved public HTTPS origin for Watchonly."
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
              _createVNode(_component_q_checkbox, {
                disable: "",
                "model-value": false,
                label: "Private mempool access requires host support"
              }),
              _createVNode(_component_q_select, {
                filled: "",
                dense: "",
                modelValue: _ctx.settings.webhook_method,
                "onUpdate:modelValue": $event => ((_ctx.settings.webhook_method) = $event),
                options: ['GET','POST'],
                label: "Webhook method"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
              _createElementVNode("div", _hoisted_66, [
                _createVNode(_component_q_btn, {
                  color: "primary",
                  onClick: _ctx.updateSettings,
                  label: "Save"
                }, null, 8 /* PROPS */, ["onClick"]),
                _createVNode(_component_q_btn, {
                  flat: "",
                  label: "Reset",
                  onClick: _ctx.resetSettings
                }, null, 8 /* PROPS */, ["onClick"]),
                _withDirectives(_createVNode(_component_q_btn, {
                  flat: "",
                  class: "q-ml-auto",
                  label: "Cancel"
                }, null, 512 /* NEED_PATCH */), [
                  [_directive_close_popup]
                ])
              ])
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
  ], 64 /* STABLE_FRAGMENT */))
}
})()
const publicView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment, withCtx: _withCtx, createTextVNode: _createTextVNode, createBlock: _createBlock } = Vue

const _hoisted_1 = {
  key: 0,
  class: "row justify-center q-mt-xl"
}
const _hoisted_2 = {
  key: 1,
  class: "text-center q-pa-xl"
}
const _hoisted_3 = {
  key: 2,
  class: "row justify-center q-mt-md"
}
const _hoisted_4 = { class: "col-lg-4 col-md-6 col-sm-8 col-xs-10" }
const _hoisted_5 = ["textContent"]
const _hoisted_6 = ["textContent"]
const _hoisted_7 = { class: "text-center" }
const _hoisted_8 = { class: "absolute-full flex flex-center text-white text-subtitle2" }
const _hoisted_9 = ["textContent"]
const _hoisted_10 = ["textContent"]
const _hoisted_11 = {
  key: 2,
  class: "full-width"
}
const _hoisted_12 = { class: "q-ml-md" }
const _hoisted_13 = ["textContent"]
const _hoisted_14 = ["textContent"]
const _hoisted_15 = ["onClick", "textContent"]
const _hoisted_16 = ["textContent"]
const _hoisted_17 = ["textContent"]
const _hoisted_18 = ["textContent"]
const _hoisted_19 = ["textContent"]
const _hoisted_20 = ["textContent"]
const _hoisted_21 = ["textContent"]
const _hoisted_22 = ["textContent"]
const _hoisted_23 = ["textContent"]
const _hoisted_24 = { class: "row justify-center q-mt-sm" }
const _hoisted_25 = { class: "col-sm-10 col-md-8 q-ma-md" }
const _hoisted_26 = { key: 0 }
const _hoisted_27 = {
  key: 1,
  class: "text-center"
}
const _hoisted_28 = { class: "row justify-center q-mt-sm" }
const _hoisted_29 = { class: "col-12 col-sm-10 col-md-8" }
const _hoisted_30 = { class: "row justify-center q-mt-sm" }
const _hoisted_31 = { class: "col-12 col-sm-10 col-md-8" }
const _hoisted_32 = { class: "row justify-center" }
const _hoisted_33 = { class: "col text-center" }
const _hoisted_34 = ["href"]
const _hoisted_35 = ["textContent"]
const _hoisted_36 = { class: "row justify-center q-mt-md" }
const _hoisted_37 = { class: "col-12 col-sm-10 col-md-8" }

return function render(_ctx, _cache) {
  const _component_q_spinner = _resolveComponent("q-spinner")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_linear_progress = _resolveComponent("q-linear-progress")
  const _component_q_item_label = _resolveComponent("q-item-label")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_badge = _resolveComponent("q-badge")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_tab = _resolveComponent("q-tab")
  const _component_q_tabs = _resolveComponent("q-tabs")
  const _component_satspay_show_qr = _resolveComponent("satspay-show-qr")
  const _component_q_tab_panel = _resolveComponent("q-tab-panel")
  const _component_q_tab_panels = _resolveComponent("q-tab-panels")
  const _component_q_card = _resolveComponent("q-card")

  return (!_ctx.charge && !_ctx.missing)
    ? (_openBlock(), _createElementBlock("div", _hoisted_1, [
        _createVNode(_component_q_spinner, {
          color: "primary",
          size: "3em"
        })
      ]))
    : (_ctx.missing)
      ? (_openBlock(), _createElementBlock("div", _hoisted_2, "Charge unavailable."))
      : (_openBlock(), _createElementBlock("div", _hoisted_3, [
          _createElementVNode("div", _hoisted_4, [
            _createVNode(_component_q_card, null, {
              default: _withCtx(() => [
                _createVNode(_component_q_card_section, { class: "text-center" }, {
                  default: _withCtx(() => [
                    _createElementVNode("div", {
                      class: "text-h4",
                      textContent: _toDisplayString(_ctx.charge.name || 'LNbits SatsPay')
                    }, null, 8 /* PROPS */, _hoisted_5),
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.charge.description.split('\n'), (line) => {
                      return (_openBlock(), _createElementBlock("div", {
                        class: "text-subtitle1",
                        textContent: _toDisplayString(line)
                      }, null, 8 /* PROPS */, _hoisted_6))
                    }), 256 /* UNKEYED_FRAGMENT */))
                  ]),
                  _: 1 /* STABLE */
                }),
                _createElementVNode("div", _hoisted_7, [
                  _createVNode(_component_q_linear_progress, {
                    size: "30px",
                    value: _ctx.charge.paid ? 1 : _ctx.charge.progress,
                    color: _ctx.charge.paid ? 'positive' : _ctx.hasEnded ? 'grey':'secondary'
                  }, {
                    default: _withCtx(() => [
                      _createElementVNode("div", _hoisted_8, [
                        (_ctx.charge.paid)
                          ? (_openBlock(), _createElementBlock("span", {
                              key: 0,
                              textContent: _toDisplayString(_ctx.$t('satspay.payment_received'))
                            }, null, 8 /* PROPS */, _hoisted_9))
                          : (_ctx.hasEnded)
                            ? (_openBlock(), _createElementBlock("span", {
                                key: 1,
                                textContent: _toDisplayString(_ctx.$t('satspay.time_elapsed'))
                              }, null, 8 /* PROPS */, _hoisted_10))
                            : (_openBlock(), _createElementBlock("div", _hoisted_11, [
                                _createElementVNode("span", _hoisted_12, [
                                  _createVNode(_component_q_spinner, {
                                    size: "1em",
                                    class: "q-mr-xs"
                                  }),
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.$t('satspay.awaiting_payment'))
                                  }, null, 8 /* PROPS */, _hoisted_13)
                                ]),
                                _createTextVNode(" " + _toDisplayString(_ctx.charge.timeLeft), 1 /* TEXT */)
                              ]))
                      ])
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["value", "color"])
                ]),
                _createVNode(_component_q_card_section, null, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_list, null, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_item_label, { header: "" }, {
                          default: _withCtx(() => [
                            _createElementVNode("span", {
                              textContent: _toDisplayString(_ctx.$t('satspay.charge_id'))
                            }, null, 8 /* PROPS */, _hoisted_14),
                            _cache[0] || (_cache[0] = _createTextVNode(": ", -1 /* CACHED */)),
                            _createElementVNode("span", {
                              class: "text-uppercase text-secondary cursor-pointer",
                              onClick: $event => (_ctx.utils.copyText(_ctx.charge.id)),
                              textContent: _toDisplayString(_ctx.charge.id)
                            }, null, 8 /* PROPS */, _hoisted_15)
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _createVNode(_component_q_item, { dense: "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_item_section, null, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_item_label, null, {
                                  default: _withCtx(() => [
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(_ctx.$t('satspay.total_to_pay'))
                                    }, null, 8 /* PROPS */, _hoisted_16),
                                    _cache[1] || (_cache[1] = _createTextVNode(": ", -1 /* CACHED */))
                                  ]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            }),
                            _createVNode(_component_q_item_section, { side: "" }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_badge, { color: "blue" }, {
                                  default: _withCtx(() => [
                                    _createElementVNode("span", {
                                      class: "text-subtitle2",
                                      textContent: _toDisplayString(_ctx.utils.formatBalance(_ctx.charge.amount, _ctx.g.denomination))
                                    }, null, 8 /* PROPS */, _hoisted_17)
                                  ]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _createVNode(_component_q_separator, { spaced: "" }),
                        _createVNode(_component_q_item, { dense: "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_item_section, null, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_item_label, null, {
                                  default: _withCtx(() => [
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(_ctx.$t('satspay.amount_paid'))
                                    }, null, 8 /* PROPS */, _hoisted_18),
                                    _cache[2] || (_cache[2] = _createTextVNode(": ", -1 /* CACHED */))
                                  ]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            }),
                            _createVNode(_component_q_item_section, { side: "" }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_badge, { color: "orange" }, {
                                  default: _withCtx(() => [
                                    _createElementVNode("span", {
                                      class: "text-subtitle2",
                                      textContent: _toDisplayString(_ctx.utils.formatBalance(_ctx.charge.balance, _ctx.g.denomination))
                                    }, null, 8 /* PROPS */, _hoisted_19)
                                  ]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        }),
                        (_ctx.charge.pending)
                          ? (_openBlock(), _createBlock(_component_q_separator, {
                              key: 0,
                              spaced: ""
                            }))
                          : _createCommentVNode("v-if", true),
                        (_ctx.charge.pending)
                          ? (_openBlock(), _createBlock(_component_q_item, {
                              key: 1,
                              dense: ""
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_item_section, null, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_item_label, null, {
                                      default: _withCtx(() => [
                                        _createElementVNode("span", {
                                          textContent: _toDisplayString(_ctx.$t('satspay.amount_pending'))
                                        }, null, 8 /* PROPS */, _hoisted_20),
                                        _cache[3] || (_cache[3] = _createTextVNode(": ", -1 /* CACHED */))
                                      ]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                }),
                                _createVNode(_component_q_item_section, { side: "" }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_badge, { color: "gray" }, {
                                      default: _withCtx(() => [
                                        _createElementVNode("span", {
                                          class: "text-subtitle2",
                                          textContent: _toDisplayString(_ctx.utils.formatBalance(_ctx.charge.pending, _ctx.g.denomination))
                                        }, null, 8 /* PROPS */, _hoisted_21)
                                      ]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            }))
                          : _createCommentVNode("v-if", true),
                        _createVNode(_component_q_separator, { spaced: "" }),
                        _createVNode(_component_q_item, { dense: "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_item_section, null, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_item_label, null, {
                                  default: _withCtx(() => [
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(_ctx.$t('satspay.amount_due'))
                                    }, null, 8 /* PROPS */, _hoisted_22),
                                    _cache[4] || (_cache[4] = _createTextVNode(": ", -1 /* CACHED */))
                                  ]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            }),
                            _createVNode(_component_q_item_section, { side: "" }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_badge, { color: "green" }, {
                                  default: _withCtx(() => [
                                    _createElementVNode("span", {
                                      class: "text-subtitle2",
                                      textContent: _toDisplayString(
                      _ctx.utils.formatBalance(
                        Math.max(0, _ctx.charge.amount - _ctx.charge.balance),
                        _ctx.g.denomination
                      )
                    )
                                    }, null, 8 /* PROPS */, _hoisted_23)
                                  ]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                }),
                (_ctx.hasEnded)
                  ? (_openBlock(), _createBlock(_component_q_card_section, { key: 0 }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_separator),
                        _createElementVNode("div", _hoisted_24, [
                          _createElementVNode("div", _hoisted_25, [
                            (!_ctx.charge.paid)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_26, [
                                  _createVNode(_component_q_icon, {
                                    class: "fit",
                                    name: "block",
                                    style: {"color":"#ccc","font-size":"min(21em, 60vw)"}
                                  })
                                ]))
                              : (_openBlock(), _createElementBlock("div", _hoisted_27, [
                                  _createVNode(_component_q_icon, {
                                    name: "check",
                                    color: "positive",
                                    class: "fit",
                                    style: {"font-size":"min(21em, 60vw)"}
                                  }),
                                  (_ctx.charge.completelink)
                                    ? (_openBlock(), _createBlock(_component_q_btn, {
                                        key: 0,
                                        outline: "",
                                        onClick: $event => (_ctx.open(_ctx.charge.completelink)),
                                        label: _ctx.charge.completelinktext
                                      }, null, 8 /* PROPS */, ["onClick", "label"]))
                                    : _createCommentVNode("v-if", true)
                                ]))
                          ])
                        ])
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : (_openBlock(), _createBlock(_component_q_card_section, { key: 1 }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_tabs, {
                          modelValue: _ctx.tab,
                          "onUpdate:modelValue": $event => ((_ctx.tab) = $event),
                          dense: "",
                          class: "text-grey",
                          "active-color": "primary",
                          "indicator-color": "primary",
                          align: "justify",
                          "narrow-indicator": "",
                          "inline-label": ""
                        }, {
                          default: _withCtx(() => [
                            (_ctx.charge.onchainaddress)
                              ? (_openBlock(), _createBlock(_component_q_tab, {
                                  key: 0,
                                  name: "uqr",
                                  icon: "qr_code",
                                  label: _ctx.$t('satspay.uqr_tab')
                                }, null, 8 /* PROPS */, ["label"]))
                              : _createCommentVNode("v-if", true),
                            (_ctx.charge.payment_request)
                              ? (_openBlock(), _createBlock(_component_q_tab, {
                                  key: 1,
                                  name: "ln",
                                  icon: "bolt",
                                  label: _ctx.$t('satspay.ln_tab')
                                }, null, 8 /* PROPS */, ["label"]))
                              : _createCommentVNode("v-if", true),
                            (_ctx.charge.onchainaddress)
                              ? (_openBlock(), _createBlock(_component_q_tab, {
                                  key: 2,
                                  name: "btc",
                                  icon: "link",
                                  label: _ctx.$t('satspay.btc_tab')
                                }, null, 8 /* PROPS */, ["label"]))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                        _createVNode(_component_q_separator),
                        _createVNode(_component_q_tab_panels, {
                          modelValue: _ctx.tab,
                          "onUpdate:modelValue": $event => ((_ctx.tab) = $event),
                          animated: "",
                          style: {"background":"none"}
                        }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_tab_panel, { name: "uqr" }, {
                              default: _withCtx(() => [
                                _createElementVNode("div", _hoisted_28, [
                                  _createElementVNode("div", _hoisted_29, [
                                    _createVNode(_component_satspay_show_qr, {
                                      "charge-id": _ctx.charge.id,
                                      "charge-amount": _ctx.charge.amount,
                                      type: 'uqr',
                                      value: _ctx.unifiedQR,
                                      href: _ctx.unifiedQR
                                    }, null, 8 /* PROPS */, ["charge-id", "charge-amount", "value", "href"])
                                  ])
                                ])
                              ]),
                              _: 1 /* STABLE */
                            }),
                            (_ctx.charge.payment_request)
                              ? (_openBlock(), _createBlock(_component_q_tab_panel, {
                                  key: 0,
                                  name: "ln"
                                }, {
                                  default: _withCtx(() => [
                                    _createElementVNode("div", _hoisted_30, [
                                      _createElementVNode("div", _hoisted_31, [
                                        _createVNode(_component_satspay_show_qr, {
                                          "charge-id": _ctx.charge.id,
                                          "charge-amount": _ctx.charge.amount,
                                          type: 'ln',
                                          value: 'LIGHTNING:' + _ctx.charge.payment_request.toUpperCase(),
                                          href: 'lightning:' + _ctx.charge.payment_request
                                        }, null, 8 /* PROPS */, ["charge-id", "charge-amount", "value", "href"])
                                      ])
                                    ])
                                  ]),
                                  _: 1 /* STABLE */
                                }))
                              : _createCommentVNode("v-if", true),
                            _createVNode(_component_q_tab_panel, { name: "btc" }, {
                              default: _withCtx(() => [
                                _createElementVNode("div", _hoisted_32, [
                                  _createElementVNode("div", _hoisted_33, [
                                    _createElementVNode("a", {
                                      class: "text-secondary",
                                      style: {"color":"unset"},
                                      href: _ctx.mempoolLink,
                                      target: "_blank"
                                    }, [
                                      _createElementVNode("span", {
                                        class: "text-subtitle1",
                                        textContent: _toDisplayString(_ctx.charge.onchainaddress)
                                      }, null, 8 /* PROPS */, _hoisted_35)
                                    ], 8 /* PROPS */, _hoisted_34)
                                  ])
                                ]),
                                _createElementVNode("div", _hoisted_36, [
                                  _createElementVNode("div", _hoisted_37, [
                                    _createVNode(_component_satspay_show_qr, {
                                      "charge-id": _ctx.charge.id,
                                      "charge-amount": _ctx.charge.amount,
                                      type: 'btc',
                                      value: _ctx.charge.onchainaddress,
                                      href: 'bitcoin:' + _ctx.charge.onchainaddress
                                    }, null, 8 /* PROPS */, ["charge-id", "charge-amount", "value", "href"])
                                  ])
                                ])
                              ]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 1 /* STABLE */
                    }))
              ]),
              _: 1 /* STABLE */
            })
          ])
        ]))
}
})()
const qrView = (()=>{
const { toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, createTextVNode: _createTextVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, resolveComponent: _resolveComponent, createVNode: _createVNode, withCtx: _withCtx } = Vue

const _hoisted_1 = { class: "row justify-center q-mb-sm" }
const _hoisted_2 = { class: "col text-center" }
const _hoisted_3 = {
  key: 0,
  class: "text-subtitle2"
}
const _hoisted_4 = ["textContent"]
const _hoisted_5 = ["textContent"]
const _hoisted_6 = ["textContent"]
const _hoisted_7 = ["textContent"]
const _hoisted_8 = { class: "row justify-center q-mb-sm" }
const _hoisted_9 = { class: "col-12 checkout-code" }
const _hoisted_10 = ["onClick"]
const _hoisted_11 = { class: "relative-position fit" }
const _hoisted_12 = { class: "row items-center q-mt-sm" }
const _hoisted_13 = { class: "col text-center" }

return function render(_ctx, _cache) {
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_responsive = _resolveComponent("q-responsive")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_menu = _resolveComponent("q-menu")

  return (_openBlock(), _createElementBlock("div", null, [
    _createElementVNode("div", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        (_ctx.type == 'btc')
          ? (_openBlock(), _createElementBlock("span", _hoisted_3, [
              _cache[1] || (_cache[1] = _createTextVNode(" Send ", -1 /* CACHED */)),
              _createElementVNode("strong", null, [
                _createElementVNode("span", {
                  textContent: _toDisplayString(_ctx.chargeAmountBtc)
                }, null, 8 /* PROPS */, _hoisted_4),
                _cache[0] || (_cache[0] = _createTextVNode(" BTC", -1 /* CACHED */))
              ]),
              _createElementVNode("span", {
                textContent: _toDisplayString(_ctx.$t('satspay.send_btc_to_address'))
              }, null, 8 /* PROPS */, _hoisted_5)
            ]))
          : _createCommentVNode("v-if", true),
        (_ctx.type == 'ln')
          ? (_openBlock(), _createElementBlock("span", {
              key: 1,
              class: "text-subtitle2",
              textContent: _toDisplayString(_ctx.$t('satspay.pay_ln_invoice'))
            }, null, 8 /* PROPS */, _hoisted_6))
          : _createCommentVNode("v-if", true),
        (_ctx.type == 'uqr')
          ? (_openBlock(), _createElementBlock("span", {
              key: 2,
              class: "text-subtitle2",
              textContent: _toDisplayString(_ctx.$t('satspay.scan_uqr'))
            }, null, 8 /* PROPS */, _hoisted_7))
          : _createCommentVNode("v-if", true)
      ])
    ]),
    _createElementVNode("div", _hoisted_8, [
      _createElementVNode("div", _hoisted_9, [
        _createElementVNode("a", {
          class: "text-secondary cursor-pointer",
          onClick: $event => (_ctx.utils.copyText(_ctx.href))
        }, [
          _createVNode(_component_q_responsive, {
            ratio: 1,
            class: "q-ma-md"
          }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_11, [
                _createVNode(_component_qrcode_vue, {
                  ref: "code",
                  "render-as": "svg",
                  value: _ctx.value,
                  size: 380,
                  margin: 4,
                  level: "M",
                  class: "checkout-qr rounded-borders"
                }, null, 8 /* PROPS */, ["value"]),
                _createVNode(_component_q_icon, {
                  class: "checkout-logo",
                  name: "bolt",
                  "aria-hidden": "true"
                })
              ])
            ]),
            _: 1 /* STABLE */
          })
        ], 8 /* PROPS */, _hoisted_10)
      ])
    ]),
    _createElementVNode("div", _hoisted_12, [
      _createElementVNode("div", _hoisted_13, [
        _createVNode(_component_q_btn, {
          outline: "",
          color: "grey",
          onClick: $event => (_ctx.utils.copyText(_ctx.value)),
          label: _ctx.$t('satspay.copy_address')
        }, null, 8 /* PROPS */, ["onClick", "label"]),
        _createVNode(_component_q_btn, {
          dense: "",
          flat: "",
          icon: "download",
          color: "grey",
          "aria-label": "Export QR"
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_menu, { "auto-close": "" }, {
              default: _withCtx(() => [
                _createVNode(_component_q_list, null, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_item, {
                      clickable: "",
                      onClick: $event => (_ctx.download('png'))
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_item_section, null, {
                          default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                            _createTextVNode("PNG", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["onClick"]),
                    _createVNode(_component_q_item, {
                      clickable: "",
                      onClick: $event => (_ctx.download('pdf'))
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_item_section, null, {
                          default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                            _createTextVNode("PDF", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["onClick"]),
                    _createVNode(_component_q_item, {
                      clickable: "",
                      onClick: _ctx.copySvg
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_item_section, null, {
                          default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                            _createTextVNode("Copy SVG", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["onClick"])
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        })
      ])
    ])
  ]))
}
})()
const messages = {}
messages.de = {
  satspay: {
    new_charge: 'Neue Zahlung',
    new_css_theme: 'Neues CSS-Theme',
    css_admin_only:
      'Aus Sicherheitsgründen ist benutzerdefiniertes CSS nur für Server-Administratoren verfügbar.',
    charges: 'Zahlungen',
    search: 'Suchen',
    export_csv: 'Als CSV exportieren',
    status: 'Status',
    title: 'Titel',
    time_left: 'Verbleibende Zeit (hh:mm:ss)',
    amount: 'Betrag',
    balance: 'Guthaben',
    pending: 'Ausstehend',
    onchain_address: 'Onchain-Adresse',
    expired: 'abgelaufen',
    paid: 'bezahlt',
    waiting: 'wartend',
    id: 'ID',
    description: 'Beschreibung',
    onchain_wallet: 'Onchain-Wallet',
    create_onchain_wallet: 'Onchain-Wallet erstellen',
    onchain_wallet_not_ready: 'nicht bereit',
    onchain_wallet_setup_required:
      'Diese Onchain-Wallet ist noch nicht eingerichtet. Schließe die Einrichtung ab, bevor du Zahlungen annimmst.',
    onchain_wallet_backup_required:
      'Sichere diese Hot-Wallet, bevor du Zahlungen annimmst.',
    setup_onchain_wallet: 'Wallet einrichten',
    backup_onchain_wallet: 'Wallet sichern',
    lnbits_wallet: 'LNbits-Wallet',
    completed_link: 'Abgeschlossener Link',
    webhook: 'Webhook',
    webhook_response: 'Webhook-Antwort',
    no_response_yet: 'noch keine Antwort',
    details: 'Details',
    check_charge_balance: 'Zahlungsguthaben prüfen',
    resend_webhook: 'Webhook erneut senden',
    delete: 'Löschen',
    themes: 'Themes',
    extension_title: 'Satspay-Erweiterung',
    extension_desc: 'SatsPayServer, Onchain/LN-Zahlungen erstellen.',
    extension_warning:
      'WARNUNG: Bei Verwendung mit der WatchOnly-Erweiterung empfehlen wir dringend, einen neuen erweiterten öffentlichen Schlüssel speziell für SatsPayServer zu verwenden!',
    swagger_docs: 'Swagger REST-API-Dokumentation',
    charge_title_label: "Titel (Standard ist 'LNbits SatsPay')",
    charge_description_label: '*Beschreibung',
    currency: 'Währung',
    converted_to_satoshis: 'Bei jeder Zahlung in Satoshis umgerechnet.',
    amount_sats: '*Betrag (Sats)',
    amount_currency: '*Betrag ({currency})',
    mins_valid: '*Gültigkeitsdauer in Minuten (max. 1440)',
    onchain: 'Onchain',
    onchain_wallet_tooltip:
      'Erstelle eine LNbits-Onchain-Wallet oder aktiviere die Onchain-Wallet-Erweiterung (Watch-Only) und füge eine Wallet hinzu',
    lnbits_wallet_label: 'LNbits-Wallet',
    zeroconf_label: 'Zeroconf (0-Bestätigungen) Zahlungen',
    zeroconf_desc:
      'Zahlungen mit 0 Bestätigungen erlauben. Dies ist weniger sicher, aber schneller. Zahlungen werden als bezahlt markiert, sobald sie im Mempool sichtbar sind.',
    fasttrack_label:
      'Fasttrack-Weiterleitung beim Checkout ohne 0-Bestätigungen.',
    fasttrack_desc:
      'Wenn aktiviert, wird der Benutzer von der Checkout-Seite weitergeleitet, sobald die Onchain-Zahlung erkannt wird (0-Bestätigung). Im Gegensatz zu 0-Conf wird auf die Onchain-Bestätigung gewartet, bevor ein Webhook mit bezahlter Zahlung gesendet wird.',
    wallet: 'Wallet *',
    show_advanced: 'Erweiterte Optionen anzeigen',
    webhook_url:
      'Webhook (URL, an die Transaktionsdaten nach Bezahlung gesendet werden)',
    completed_btn_url: 'URL der Abschlusstaste',
    completed_btn_text: "Text der Abschlusstaste (z.B. 'Zurück zum Händler')",
    custom_css_theme: 'Benutzerdefiniertes CSS-Theme (optional)',
    create_charge: 'Zahlung erstellen',
    cancel: 'Abbrechen',
    theme_title: '*Titel',
    custom_css: 'Benutzerdefiniertes CSS',
    update_css_theme: 'CSS-Theme aktualisieren',
    save_css_theme: 'CSS-Theme speichern',
    response: 'Antwort',
    close: 'Schließen',
    col_id: 'ID',
    col_name: 'Name',
    col_time_left: 'Verbleibende Zeit',
    col_time_to_pay: 'Zahlungsfrist',
    col_amount: 'Zu zahlender Betrag',
    col_balance: 'Guthaben',
    col_pending: 'Ausstehendes Guthaben',
    col_onchain_address: 'Onchain-Adresse',
    col_lnbits_wallet: 'LNbits-Wallet',
    col_webhook: 'Webhook-Link',
    col_paid_link: 'Bezahlter Link',
    col_css_title: 'Titel',
    col_css_id: 'ID',
    webhook_sent: 'Webhook gesendet',
    charge_paid: 'Zahlung erhalten',
    charge_pending: 'Zahlung noch ausstehend...',
    delete_theme_confirm: 'Möchten Sie dieses Theme wirklich löschen?',
    delete_charge_confirm: 'Möchten Sie diesen Zahlungslink wirklich löschen?',
    charge_id: 'Zahlungs-ID',
    total_to_pay: 'Zu zahlender Gesamtbetrag',
    amount_paid: 'Bezahlter Betrag',
    amount_pending: 'Ausstehender Betrag',
    amount_due: 'Fälliger Betrag',
    uqr_tab: 'UQR (BIP21)',
    ln_tab: 'Lightning',
    btc_tab: 'Onchain',
    redirecting: 'Weiterleitung in 5 Sekunden',
    send_btc_to_address: 'an diese Onchain-Adresse',
    pay_ln_invoice: 'Diese Lightning-Network-Rechnung bezahlen:',
    scan_uqr: 'QR mit einer BIP21-kompatiblen Wallet scannen:',
    copy_address: 'Adresse kopieren',
    payment_received: 'Zahlung erhalten',
    awaiting_payment: 'Warte auf Zahlung...',
    time_elapsed: 'Zeit abgelaufen',
    ws_reconnecting:
      'WebSocket-Verbindung getrennt. Erneuter Verbindungsversuch...'
  }
}
messages.en = {
  satspay: {
    new_charge: 'New charge',
    new_css_theme: 'New CSS Theme',
    css_admin_only:
      'For security reason, custom css is only available to server admins.',
    charges: 'Charges',
    search: 'Search',
    export_csv: 'Export to CSV',
    status: 'Status',
    title: 'Title',
    time_left: 'Time Left (hh:mm:ss)',
    amount: 'Amount',
    balance: 'Balance',
    pending: 'Pending',
    onchain_address: 'Onchain Address',
    expired: 'expired',
    paid: 'paid',
    waiting: 'waiting',
    id: 'ID',
    description: 'Description',
    onchain_wallet: 'Onchain Wallet',
    create_onchain_wallet: 'Create onchain wallet',
    onchain_wallet_not_ready: 'not ready',
    onchain_wallet_setup_required:
      'This onchain wallet is not set up yet. Finish setup before accepting payments.',
    onchain_wallet_backup_required:
      'Back up this hot wallet before accepting payments.',
    setup_onchain_wallet: 'Set up wallet',
    backup_onchain_wallet: 'Back up wallet',
    lnbits_wallet: 'LNbits Wallet',
    completed_link: 'Completed Link',
    webhook: 'Webhook',
    webhook_response: 'Webhook Response',
    no_response_yet: 'no response yet',
    details: 'Details',
    check_charge_balance: 'Check charge balance',
    resend_webhook: 'Resend Webhook',
    delete: 'Delete',
    themes: 'Themes',
    extension_title: 'Satspay Extension',
    extension_desc: 'SatsPayServer, create Onchain/LN charges.',
    extension_warning:
      'WARNING: If using with the WatchOnly extension, we highly recommend using a fresh extended public Key specifically for SatsPayServer!',
    swagger_docs: 'Swagger REST API Documentation',
    charge_title_label: "Title (Default is 'LNbits SatsPay')",
    charge_description_label: '*Description',
    currency: 'Currency',
    converted_to_satoshis: 'Converted to satoshis at each payment.',
    amount_sats: '*Amount (sats)',
    amount_currency: '*Amount ({currency})',
    mins_valid: '*Mins valid for (max 1440)',
    onchain: 'Onchain',
    onchain_wallet_tooltip:
      'Create an LNbits onchain wallet, or activate the Onchain Wallet (watch-only) extension and add a wallet',
    lnbits_wallet_label: 'LNbits wallet',
    zeroconf_label: 'Zeroconf (0-conf) payments',
    zeroconf_desc:
      'Allow payments with 0 confirmations. This is less secure but faster. Payments will be marked paid once they are seen on the mempool.',
    fasttrack_label: 'Fastrack redirect in checkout without 0-conf.',
    fasttrack_desc:
      'If enabled, the user will be redirected from the checkout page once the onchain payment is detected (0-conf). Unlike 0-conf it will wait for the onchain to be confirmed to send a webhook with charge is paid.',
    wallet: 'Wallet *',
    show_advanced: 'Show advanced options',
    webhook_url: 'Webhook (URL to send transaction data to once paid)',
    completed_btn_url: 'Completed button URL',
    completed_btn_text: "Completed button text (ie 'Back to merchant')",
    custom_css_theme: 'Custom CSS theme (optional)',
    create_charge: 'Create Charge',
    cancel: 'Cancel',
    theme_title: '*Title',
    custom_css: 'Custom CSS',
    update_css_theme: 'Update CSS theme',
    save_css_theme: 'Save CSS theme',
    response: 'Response',
    close: 'Close',
    col_id: 'ID',
    col_name: 'Name',
    col_time_left: 'Time left',
    col_time_to_pay: 'Time to Pay',
    col_amount: 'Amount to pay',
    col_balance: 'Balance',
    col_pending: 'Pending Balance',
    col_onchain_address: 'Onchain Address',
    col_lnbits_wallet: 'LNbits wallet',
    col_webhook: 'Webhook link',
    col_paid_link: 'Paid link',
    col_css_title: 'Title',
    col_css_id: 'ID',
    webhook_sent: 'Webhook sent',
    charge_paid: 'Charge paid',
    charge_pending: 'Charge still pending...',
    delete_theme_confirm: 'Are you sure you want to delete this theme?',
    delete_charge_confirm: 'Are you sure you want to delete this pay link?',
    charge_id: 'Charge ID',
    total_to_pay: 'Total to pay',
    amount_paid: 'Amount paid',
    amount_pending: 'Amount pending',
    amount_due: 'Amount due',
    uqr_tab: 'UQR (BIP21)',
    ln_tab: 'Lightning',
    btc_tab: 'Onchain',
    redirecting: 'Redirecting after 5 seconds',
    send_btc_to_address: 'to this onchain address',
    pay_ln_invoice: 'Pay this lightning-network invoice:',
    scan_uqr: 'Scan QR with a wallet supporting BIP21:',
    copy_address: 'Copy address',
    payment_received: 'Payment received',
    awaiting_payment: 'Awaiting payment...',
    time_elapsed: 'Time elapsed',
    ws_reconnecting: 'WebSocket connection closed. Retrying...'
  }
}
messages.es = {
  satspay: {
    new_charge: 'Nuevo cobro',
    new_css_theme: 'Nuevo tema CSS',
    css_admin_only:
      'Por razones de seguridad, el CSS personalizado solo está disponible para administradores del servidor.',
    charges: 'Cobros',
    search: 'Buscar',
    export_csv: 'Exportar a CSV',
    status: 'Estado',
    title: 'Título',
    time_left: 'Tiempo restante (hh:mm:ss)',
    amount: 'Cantidad',
    balance: 'Saldo',
    pending: 'Pendiente',
    onchain_address: 'Dirección onchain',
    expired: 'vencido',
    paid: 'pagado',
    waiting: 'esperando',
    id: 'ID',
    description: 'Descripción',
    onchain_wallet: 'Billetera onchain',
    create_onchain_wallet: 'Crear billetera onchain',
    onchain_wallet_not_ready: 'no lista',
    onchain_wallet_setup_required:
      'Esta billetera onchain aún no está configurada. Completa la configuración antes de aceptar pagos.',
    onchain_wallet_backup_required:
      'Haz una copia de seguridad de esta billetera caliente antes de aceptar pagos.',
    setup_onchain_wallet: 'Configurar billetera',
    backup_onchain_wallet: 'Respaldar billetera',
    lnbits_wallet: 'Billetera LNbits',
    completed_link: 'Enlace completado',
    webhook: 'Webhook',
    webhook_response: 'Respuesta del webhook',
    no_response_yet: 'sin respuesta aún',
    details: 'Detalles',
    check_charge_balance: 'Verificar saldo del cobro',
    resend_webhook: 'Reenviar webhook',
    delete: 'Eliminar',
    themes: 'Temas',
    extension_title: 'Extensión Satspay',
    extension_desc: 'SatsPayServer, crea cobros Onchain/LN.',
    extension_warning:
      '¡ADVERTENCIA: Si se usa con la extensión WatchOnly, recomendamos encarecidamente usar una nueva clave pública extendida específicamente para SatsPayServer!',
    swagger_docs: 'Documentación Swagger REST API',
    charge_title_label: "Título (El valor predeterminado es 'LNbits SatsPay')",
    charge_description_label: '*Descripción',
    currency: 'Moneda',
    converted_to_satoshis: 'Convertido a satoshis en cada pago.',
    amount_sats: '*Cantidad (sats)',
    amount_currency: '*Cantidad ({currency})',
    mins_valid: '*Minutos válido (máx. 1440)',
    onchain: 'Onchain',
    onchain_wallet_tooltip:
      'Crea una billetera onchain de LNbits o activa la extensión Onchain Wallet (watch-only) y añade una billetera',
    lnbits_wallet_label: 'Billetera LNbits',
    zeroconf_label: 'Pagos Zeroconf (0-conf)',
    zeroconf_desc:
      'Permitir pagos con 0 confirmaciones. Esto es menos seguro pero más rápido. Los pagos se marcarán como pagados una vez que se vean en el mempool.',
    fasttrack_label: 'Redirección Fasttrack en el checkout sin 0-conf.',
    fasttrack_desc:
      'Si está habilitado, el usuario será redirigido desde la página de pago una vez que se detecte el pago onchain (0-conf). A diferencia de 0-conf, esperará la confirmación onchain antes de enviar el webhook con el cobro pagado.',
    wallet: 'Billetera *',
    show_advanced: 'Mostrar opciones avanzadas',
    webhook_url:
      'Webhook (URL a la que enviar datos de transacción una vez pagado)',
    completed_btn_url: 'URL del botón de completado',
    completed_btn_text:
      "Texto del botón de completado (ej. 'Volver al comerciante')",
    custom_css_theme: 'Tema CSS personalizado (opcional)',
    create_charge: 'Crear cobro',
    cancel: 'Cancelar',
    theme_title: '*Título',
    custom_css: 'CSS personalizado',
    update_css_theme: 'Actualizar tema CSS',
    save_css_theme: 'Guardar tema CSS',
    response: 'Respuesta',
    close: 'Cerrar',
    col_id: 'ID',
    col_name: 'Nombre',
    col_time_left: 'Tiempo restante',
    col_time_to_pay: 'Tiempo para pagar',
    col_amount: 'Cantidad a pagar',
    col_balance: 'Saldo',
    col_pending: 'Saldo pendiente',
    col_onchain_address: 'Dirección onchain',
    col_lnbits_wallet: 'Billetera LNbits',
    col_webhook: 'Enlace webhook',
    col_paid_link: 'Enlace de pago',
    col_css_title: 'Título',
    col_css_id: 'ID',
    webhook_sent: 'Webhook enviado',
    charge_paid: 'Cobro pagado',
    charge_pending: 'Cobro aún pendiente...',
    delete_theme_confirm: '¿Estás seguro de que quieres eliminar este tema?',
    delete_charge_confirm:
      '¿Estás seguro de que quieres eliminar este enlace de pago?',
    charge_id: 'ID del cobro',
    total_to_pay: 'Total a pagar',
    amount_paid: 'Cantidad pagada',
    amount_pending: 'Cantidad pendiente',
    amount_due: 'Cantidad adeudada',
    uqr_tab: 'UQR (BIP21)',
    ln_tab: 'Lightning',
    btc_tab: 'Onchain',
    redirecting: 'Redirigiendo en 5 segundos',
    send_btc_to_address: 'a esta dirección onchain',
    pay_ln_invoice: 'Paga esta factura de la red Lightning:',
    scan_uqr: 'Escanea el QR con una billetera compatible con BIP21:',
    copy_address: 'Copiar dirección',
    payment_received: 'Pago recibido',
    awaiting_payment: 'Esperando pago...',
    time_elapsed: 'Tiempo transcurrido',
    ws_reconnecting: 'Conexión WebSocket cerrada. Reintentando...'
  }
}
messages.fr = {
  satspay: {
    new_charge: 'Nouveau paiement',
    new_css_theme: 'Nouveau thème CSS',
    css_admin_only:
      "Pour des raisons de sécurité, le CSS personnalisé n'est disponible que pour les administrateurs du serveur.",
    charges: 'Paiements',
    search: 'Rechercher',
    export_csv: 'Exporter en CSV',
    status: 'Statut',
    title: 'Titre',
    time_left: 'Temps restant (hh:mm:ss)',
    amount: 'Montant',
    balance: 'Solde',
    pending: 'En attente',
    onchain_address: 'Adresse onchain',
    expired: 'expiré',
    paid: 'payé',
    waiting: 'en attente',
    id: 'ID',
    description: 'Description',
    onchain_wallet: 'Portefeuille onchain',
    create_onchain_wallet: 'Créer un portefeuille onchain',
    onchain_wallet_not_ready: 'non prêt',
    onchain_wallet_setup_required:
      "Ce portefeuille onchain n'est pas encore configuré. Terminez la configuration avant d'accepter des paiements.",
    onchain_wallet_backup_required:
      'Sauvegardez ce portefeuille chaud avant d’accepter des paiements.',
    setup_onchain_wallet: 'Configurer le portefeuille',
    backup_onchain_wallet: 'Sauvegarder le portefeuille',
    lnbits_wallet: 'Portefeuille LNbits',
    completed_link: 'Lien de confirmation',
    webhook: 'Webhook',
    webhook_response: 'Réponse webhook',
    no_response_yet: 'pas encore de réponse',
    details: 'Détails',
    check_charge_balance: 'Vérifier le solde du paiement',
    resend_webhook: 'Renvoyer le webhook',
    delete: 'Supprimer',
    themes: 'Thèmes',
    extension_title: 'Extension Satspay',
    extension_desc: 'SatsPayServer, créer des paiements Onchain/LN.',
    extension_warning:
      "AVERTISSEMENT : Si vous utilisez l'extension WatchOnly, nous recommandons vivement d'utiliser une nouvelle clé publique étendue spécifiquement pour SatsPayServer !",
    swagger_docs: 'Documentation Swagger REST API',
    charge_title_label: "Titre (Par défaut 'LNbits SatsPay')",
    charge_description_label: '*Description',
    currency: 'Devise',
    converted_to_satoshis: 'Converti en satoshis à chaque paiement.',
    amount_sats: '*Montant (sats)',
    amount_currency: '*Montant ({currency})',
    mins_valid: '*Durée de validité en minutes (max 1440)',
    onchain: 'Onchain',
    onchain_wallet_tooltip:
      "Créez un portefeuille onchain LNbits ou activez l'extension Onchain Wallet (watch-only) et ajoutez un portefeuille",
    lnbits_wallet_label: 'Portefeuille LNbits',
    zeroconf_label: 'Paiements Zeroconf (0-conf)',
    zeroconf_desc:
      "Autoriser les paiements avec 0 confirmation. C'est moins sécurisé mais plus rapide. Les paiements seront marqués comme payés dès qu'ils seront visibles dans le mempool.",
    fasttrack_label: 'Redirection Fasttrack au checkout sans 0-conf.',
    fasttrack_desc:
      "Si activé, l'utilisateur sera redirigé depuis la page de paiement dès que le paiement onchain est détecté (0-conf). Contrairement au 0-conf, il attendra la confirmation onchain avant d'envoyer un webhook indiquant que le paiement est effectué.",
    wallet: 'Portefeuille *',
    show_advanced: 'Afficher les options avancées',
    webhook_url:
      'Webhook (URL à laquelle envoyer les données de transaction une fois payé)',
    completed_btn_url: 'URL du bouton de confirmation',
    completed_btn_text:
      "Texte du bouton de confirmation (ex. 'Retour au marchand')",
    custom_css_theme: 'Thème CSS personnalisé (optionnel)',
    create_charge: 'Créer un paiement',
    cancel: 'Annuler',
    theme_title: '*Titre',
    custom_css: 'CSS personnalisé',
    update_css_theme: 'Mettre à jour le thème CSS',
    save_css_theme: 'Enregistrer le thème CSS',
    response: 'Réponse',
    close: 'Fermer',
    col_id: 'ID',
    col_name: 'Nom',
    col_time_left: 'Temps restant',
    col_time_to_pay: 'Délai de paiement',
    col_amount: 'Montant à payer',
    col_balance: 'Solde',
    col_pending: 'Solde en attente',
    col_onchain_address: 'Adresse onchain',
    col_lnbits_wallet: 'Portefeuille LNbits',
    col_webhook: 'Lien webhook',
    col_paid_link: 'Lien de paiement',
    col_css_title: 'Titre',
    col_css_id: 'ID',
    webhook_sent: 'Webhook envoyé',
    charge_paid: 'Paiement reçu',
    charge_pending: 'Paiement toujours en attente...',
    delete_theme_confirm: 'Êtes-vous sûr de vouloir supprimer ce thème ?',
    delete_charge_confirm:
      'Êtes-vous sûr de vouloir supprimer ce lien de paiement ?',
    charge_id: 'ID du paiement',
    total_to_pay: 'Total à payer',
    amount_paid: 'Montant payé',
    amount_pending: 'Montant en attente',
    amount_due: 'Montant dû',
    uqr_tab: 'UQR (BIP21)',
    ln_tab: 'Lightning',
    btc_tab: 'Onchain',
    redirecting: 'Redirection dans 5 secondes',
    send_btc_to_address: 'à cette adresse onchain',
    pay_ln_invoice: 'Payez cette facture Lightning Network :',
    scan_uqr: 'Scannez le QR avec un portefeuille supportant BIP21 :',
    copy_address: "Copier l'adresse",
    payment_received: 'Paiement reçu',
    awaiting_payment: 'En attente de paiement...',
    time_elapsed: 'Temps écoulé',
    ws_reconnecting: 'Connexion WebSocket fermée. Nouvelle tentative...'
  }
}

// Match the limits of the LNbits CSV bridge. The parent quotes and neutralizes
// cells, and asks the merchant to confirm each file separately.
function chargeFiles(columns, charges) {
  const size = value => new TextEncoder().encode(JSON.stringify(value)).length
  const headers = columns.map(c => c.label)
  const overhead = size({columns: headers, rows: []})
  const files = []
  let rows = []
  let bytes = overhead
  for (const charge of charges) {
    const row = columns.map(c => String(charge[c.field] ?? ''))
    const length = size(row)
    if (length + overhead > 1048576)
      throw new Error('Charge exceeds the CSV export size limit.')
    if (
      rows.length === 10000 ||
      bytes + length + (rows.length ? 1 : 0) > 1048576
    ) {
      files.push({columns: headers, rows})
      rows = []
      bytes = overhead
    }
    bytes += length + (rows.length ? 1 : 0)
    rows.push(row)
  }
  files.push({columns: headers, rows})
  return files
}

// Admin themes remain local to the checkout. Apply individual properties so
// the sandbox never needs a stylesheet, imports, images or external fonts.
function checkoutTheme() {
  let current
  let rules = []
  const changed = new Map()
  function reset() {
    for (const [el, original] of changed) {
      for (const [name, value, priority] of original)
        el.style.setProperty(name, value, priority)
    }
    changed.clear()
  }
  function apply(css) {
    if (current !== css) {
      reset()
      current = css
      rules = []
      for (const [, selector, body] of (css || '').matchAll(
        /([^{}]+)\{([^{}]*)\}/g
      )) {
        const styles = []
        for (const declaration of body.split(';')) {
          const i = declaration.indexOf(':')
          if (i < 1) continue
          const name = declaration.slice(0, i).trim().toLowerCase()
          const value = declaration
            .slice(i + 1)
            .replace(/!\s*important\s*$/i, '')
            .trim()
          if (
            /^(?:color|background(?:-color)?|font(?:-size|-family|-weight|-style)?|border(?:-(?:top|right|bottom|left))?(?:-radius|-width|-color|-style)?|(?:margin|padding)(?:-top|-right|-bottom|-left)?|box-shadow|text-shadow|text-align|line-height|letter-spacing|text-transform|text-decoration|word-spacing|white-space|overflow-wrap|--q-(?:primary|secondary|accent|positive|negative|warning|info))$/.test(
              name
            ) &&
            CSS.supports(name.startsWith('--q-') ? 'color' : name, value)
          )
            styles.push([name, value])
        }
        if (styles.length) rules.push([selector.trim(), styles])
      }
    }
    for (const el of changed.keys()) if (!el.isConnected) changed.delete(el)
    for (const [selector, styles] of rules) {
      let targets
      try {
        targets = document.querySelectorAll(selector)
      } catch {
        continue
      }
      for (const el of targets) {
        if (
          el !== document.body &&
          (!el.closest('#checkout') || el.closest('.checkout-code'))
        )
          continue
        if (!changed.has(el)) changed.set(el, [])
        const original = changed.get(el)
        for (const [name, value] of styles) {
          if (!original.some(([key]) => key === name))
            original.push([
              name,
              el.style.getPropertyValue(name),
              el.style.getPropertyPriority(name)
            ])
          // Quasar colors and the host theme use important utility classes.
          el.style.setProperty(name, value, 'important')
        }
      }
    }
  }
  return {apply, reset}
}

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
