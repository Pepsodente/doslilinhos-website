const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];let me=null,mode='login',stock={};const freq={weekly:'Semanal',biweekly:'Quinzenal',monthly:'Mensal'},substat={requested:'A aguardar aprovação',active:'Ativa',paused:'Pausada',cancelled:'Cancelada',rejected:'Recusada'},status={pending:'Pedido recebido',confirmed:'Confirmada',completed:'Concluída',cancelled:'Cancelada',expired:'Expirada'};function notice(t){const e=document.createElement('div');e.className='notice';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),5000)}async function api(p,o={}){const r=await fetch(p,{...o,headers:{Accept:'application/json',...(o.body?{'Content-Type':'application/json'}:{}),...(o.headers||{})}}),d=await r.json();if(!r.ok||d.success===false)throw new Error(d.error||`Erro ${r.status}`);return d}$('#year')&&($('#year').textContent=new Date().getFullYear());$('#menuButton')?.addEventListener('click',()=>document.body.classList.toggle('menu-open'));$('#avatarButton')?.addEventListener('click',e=>{e.stopPropagation();const x=$('#avatarMenu').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',x)});$('#avatarMenu')?.addEventListener('click',e=>e.stopPropagation());document.addEventListener('click',()=>$('#avatarMenu')?.classList.remove('open'));
async function session() {

  const d =
    await api('/api/auth/me');

  me = d.customer;

  document.body.classList.toggle(
    'authenticated',
    d.authenticated
  );

  if (me) {

    $('#menuName') &&
      (
        $('#menuName').textContent =
        me.username || me.name
      );
const avatarButton =
  document.querySelector(
    '#avatarButton'
  );

let avatarUsername =
  document.querySelector(
    '.avatar-username'
  );

if (
  avatarButton &&
  !avatarUsername
) {
  avatarUsername =
    document.createElement(
      'span'
    );

  avatarUsername.className =
    'avatar-username';

  avatarButton.appendChild(
    avatarUsername
  );
}

if (avatarUsername) {
  avatarUsername.textContent =
    me.username || me.name;
}
    $('#menuEmail') &&
      (
        $('#menuEmail').textContent =
        me.email
      );

    $('#welcomeTitle') &&
      (
        $('#welcomeTitle').textContent =
        `Olá, ${me.username || me.name}`
      );

    if (
      me.avatarAvailable &&
      me.avatarUrl
    ) {

      const targets = [
        document.querySelector(
          '#avatarButton .person-icon'
        ),
        document.querySelector(
          '.customer-avatar'
        )
      ];

      targets.forEach(target => {

        if (!target) {
          return;
        }

        target.innerHTML = `
          <img
            src="${me.avatarUrl}"
            alt="Fotografia"
            style="
              width:100%;
              height:100%;
              object-fit:cover;
              object-position:center;
              border-radius:50%;
            "
          >
        `;
      });

    }

  } else if (
    document.body.classList.contains(
      'requires-auth'
    )
  ) {

    location.href = '/?login=1';

  }

}

session().catch(
  console.error
);
function auth(selectedMode) {
  mode = selectedMode;

  const registering =
    selectedMode === 'register';

  const dialog = $('#authDialog');
  const form = $('#authForm');
  const title = $('#authTitle');
  const submitButton = $('#authSubmit');
  const switchButton = $('#authSwitch');
  const message = $('#authMessage');
  const identifier = $('#authIdentifier');
  const email = $('#authEmail');
  const recoveryLink = $('#recoverAccessLink');

  /*
   * Campos exclusivos da criação de conta.
   * São identificados pelos nomes, sem depender
   * apenas da classe register-field.
   */
  const registrationNames = [
    'name',
    'username',
    'email',
    'passwordConfirmation',
    'notificationsEnabled',
    'privacyAccepted'
  ];

  for (const name of registrationNames) {
    const control =
      form?.elements.namedItem(name);

    if (!control) {
      continue;
    }

    const field =
      control.closest('label');

    control.disabled = !registering;

    if (name === 'privacyAccepted') {
      control.required = registering;
    }

    if (
      name === 'name' ||
      name === 'username' ||
      name === 'email' ||
      name === 'passwordConfirmation'
    ) {
      control.required = registering;
    }

    if (field) {
      field.hidden = !registering;

      if (registering) {
        field.style.removeProperty(
          'display'
        );
      } else {
        field.style.setProperty(
          'display',
          'none',
          'important'
        );
      }
    }
  }

  /*
   * Identificador usado apenas no login.
   */
  if (identifier) {
    const identifierField =
      identifier.closest('label');

    identifier.disabled = registering;
    identifier.required = !registering;

    if (identifierField) {
      identifierField.hidden = registering;

      if (registering) {
        identifierField.style.setProperty(
          'display',
          'none',
          'important'
        );
      } else {
        identifierField.style.removeProperty(
          'display'
        );
      }
    }
  }

  /*
   * Ajustar a palavra-passe ao modo atual.
   */
  const password =
    form?.elements.namedItem(
      'password'
    );

  if (password) {
    password.required = true;

    password.autocomplete =
      registering
        ? 'new-password'
        : 'current-password';
  }

  if (title) {
    title.textContent =
      registering
        ? 'Criar conta'
        : 'Entrar';
  }

  if (submitButton) {
    submitButton.textContent =
      registering
        ? 'Criar conta'
        : 'Entrar';
  }

  if (switchButton) {
    switchButton.textContent =
      registering
        ? 'Já tem conta? Entrar'
        : 'Ainda não tem conta? Criar conta';
  }

  if (recoveryLink) {
    recoveryLink.hidden = registering;

    if (registering) {
      recoveryLink.style.setProperty(
        'display',
        'none',
        'important'
      );
    } else {
      recoveryLink.style.setProperty(
        'display',
        'block',
        'important'
      );
    }
  }

  if (message) {
    message.textContent = '';
  }

  if (dialog && !dialog.open) {
    dialog.showModal();
  }
}
$$('[data-auth]').forEach(b=>b.onclick=()=>auth(b.dataset.auth));$('#authSwitch')?.addEventListener('click',()=>auth(mode==='login'?'register':'login'));$$('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());$('#authForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget,d=new FormData(f),body={password:d.get('password')};if(mode==='login')body.identifier=String(d.get('identifier')||'').trim();if(mode==='register'){body.email=String(d.get('email')||'').trim();const u=String(d.get('username')||'').trim(),c=String(d.get('passwordConfirmation')||'');if(!/^[A-Za-z0-9._-]{3,30}$/.test(u))return $('#authMessage').textContent='Nome de utilizador inválido ou com espaços.';if(body.password!==c)return $('#authMessage').textContent='As palavras-passe não coincidem.';Object.assign(body,{name:d.get('name'),username:u,passwordConfirmation:c,notificationsEnabled:!!d.get('notificationsEnabled'),privacyAccepted:!!d.get('privacyAccepted')})}
                                                                                                                                                                                                                                                                                       try{await api(`/api/auth/${mode}`,{method:'POST',body:JSON.stringify(body)});f.reset();location.href='/area-cliente.html'}catch(x){$('#authMessage').textContent=x.message}});$('#logoutButton')?.addEventListener('click',async()=>
  {await api('/api/auth/logout',{method:'POST'});location.href='/'});async function loadStock(){if(!$('#stockPanel'))return;const d=await api('/api/stock');stock=d.stock;$('#stockPanel').textContent=`${stock.availableEggs} ovos disponíveis`;$('#eggFormats').innerHTML=[6,12,18,30].filter(x=>x<=stock.availableEggs).map((x,i)=>`<button class="format ${i?'':'active'}" data-eggs="${x}">${x} ovos</button>`).join('');$$('.format').forEach(b=>b.onclick=()=>{$$('.format').forEach(x=>x.classList.toggle('active',x===b))})}loadStock().catch(console.error);$('#reserveButton')?.addEventListener('click',()=>{if(!me)return auth('login');const e=$('.format.active')?.dataset.eggs;if(!e)return;$('#orderSummary').textContent=`Pedido de ${e} ovos`;$('#orderDialog').dataset.eggs=e;$('#orderDialog').showModal()});$('#orderForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget,d=new FormData(f),eggs=Number($('#orderDialog').dataset.eggs);
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       await api('/api/reservations',{method:'POST',body:JSON.stringify({packs:eggs/6,notes:d.get('notes'),termsAccepted:!!d.get('termsAccepted')})});location.href='/encomendas.html'});$('#subscribeButton')?.addEventListener('click',()=>me?$('#subscriptionDialog').showModal():auth('login'));$('#subscriptionForm')?.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(e.currentTarget);await api('/api/subscriptions',{method:'POST',body:JSON.stringify({eggs:+d.get('eggs'),frequency:d.get('frequency'),shortagePreference:d.get('shortage'),termsAccepted:!!d.get('termsAccepted')})});location.href='/subscricoes.html'});
function escapeHtml(value) {
  const replacements = {
    '\u0026': '\u0026amp;',
    '\u003C': '\u0026lt;',
    '\u003E': '\u0026gt;',
    '\u0022': '\u0026quot;',
    '\u0027': '\u0026#39;'
  };

  return String(value ?? '').replace(
    /[\u0026\u003C\u003E\u0022\u0027]/g,
    character => replacements[character]
  );
}

function formatOrderMoney(cents) {
  return new Intl.NumberFormat(
    'pt-PT',
    {
      style: 'currency',
      currency: 'EUR'
    }
  ).format(
    Number(cents || 0) / 100
  );
}

function formatOrderDate(value) {
  if (!value) {
    return '';
  }

  const normalized =
    String(value).includes('T')
      ? String(value)
      : `${String(value).replace(' ', 'T')}Z`;

  const date = new Date(normalized);

  if (Number.isNaN(date.getTime())) {
    return escapeHtml(value);
  }

  return new Intl.DateTimeFormat(
    'pt-PT',
    {
      dateStyle: 'short'
    }
  ).format(date);
}

function orderStatusLabel(order) {
  if (order.payment_status === 'pending') {
    return 'A aguardar pagamento';
  }

  if (order.payment_status === 'paid') {
    return 'Pagamento recebido';
  }

  if (order.payment_status === 'refunded') {
    return 'Pagamento reembolsado';
  }

  if (order.payment_status === 'refund_pending') {
    return 'Reembolso em processamento';
  }

  if (order.payment_status === 'refund_failed') {
    return 'Reembolso por verificar';
  }

  const labels = {
    pending: 'Pedido recebido',
    confirmed: 'Confirmada',
    ready: 'Pronta',
    completed: 'Concluída',
    cancelled: 'Cancelada',
    expired: 'Expirada'
  };

  return (
    labels[order.status] ||
    escapeHtml(order.status) ||
    'Em processamento'
  );
}

function orderDocumentCard({
  type,
  label,
  status: documentStatus,
  number,
  date,
  url
}) {
  const iconLabels = {
    receipt: 'RC',
    invoice: 'FT',
    credit: 'NC'
  };

  const iconLabel =
    iconLabels[type] || 'PDF';

  if (
    documentStatus === 'available' &&
    url
  ) {
    return `
      <article class="order-document">
        <span
          class="document-icon ${type}"
          aria-hidden="true"
        >
          ${iconLabel}
        </span>

        <div class="document-information">
          <strong>
            ${escapeHtml(label)}
          </strong>

          <small>
            ${
              escapeHtml(
                number ||
                'Documento disponível'
              )
            }
            ${
              date
                ? ` · ${formatOrderDate(date)}`
                : ''
            }
          </small>
        </div>

        <a
          class="document-download"
          href="${escapeHtml(url)}"
          target="_blank"
          rel="noopener"
        >
          Descarregar PDF
        </a>
      </article>
    `;
  }

  if (
    documentStatus === 'processing' ||
    documentStatus === 'pending'
  ) {
    const statusText =
      documentStatus === 'processing'
        ? 'A processar'
        : 'A aguardar emissão';

    return `
      <article class="order-document pending">
        <span
          class="document-icon ${type}"
          aria-hidden="true"
        >
          ${iconLabel}
        </span>

        <div class="document-information">
          <strong>
            ${escapeHtml(label)}
          </strong>

          <small>
            ${statusText}
          </small>
        </div>

        <span class="document-status">
          ${statusText}
        </span>
      </article>
    `;
  }

  return `
    <article class="order-document uailable">
      <span
        class="document-icon ${type}"
        aria-hidden="true"
      >
        ${iconLabel}
      </span>

      <div class="document-information">
        <strong>
          ${escapeHtml(label)}
        </strong>

        <small>
          Não disponível
        </small>
      </div>
    </article>
  `;
}

async function loadOrders() {
  const ordersList = $('#ordersList');

  if (!ordersList) {
    return;
  }

  try {
    const data = await api(
      '/api/my/orders'
    );

    const orders =
      Array.isArray(data.orders)
        ? data.orders
        : [];

    if (!orders.length) {
      ordersList.innerHTML = `
        <div class="empty-state">
          <h2>
            Ainda não existem encomendas
          </h2>

          <p>
            Quando fizeres uma reserva,
            poderás acompanhar aqui o pedido,
            o pagamento e os documentos.
          </p>

          <a
            class="button solid"
            href="/produtos.html"
          >
            Ver produtos
          </a>
        </div>
      `;

      return;
    }

    ordersList.innerHTML =
      orders.map(order => {
        const documents =
          order.documents || {};

        const receipt =
          documents.receipt || {
            status: 'not_available'
          };

        const invoice =
          documents.invoice || {
            status: 'not_available'
          };

        const creditNote =
          documents.creditNote || {
            status: 'not_available'
          };

        const showCreditNote =
          creditNote.status === 'available' ||
          creditNote.status === 'pending';

        const technicalOrder =
          String(
            order.internal_notes || ''
          ).startsWith('TESTE TÉCNICO');

        return `
          <article
            class="order-card"
            id="pedido-${Number(order.id)}"
          >
            <header class="order-card-head">
              <div>
                <p class="order-reference">
                  Encomenda
                </p>

                <h2>
                  ${escapeHtml(order.order_number)}
                </h2>

                <span
                  class="
                    order-status
                    payment-${
                      escapeHtml(
                        order.payment_status ||
                        'unknown'
                      )
                    }
                  "
                >
                  ${orderStatusLabel(order)}
                </span>
              </div>

              <div class="order-total">
                <small>Total</small>

                <strong>
                  ${formatOrderMoney(
                    order.total_cents
                  )}
                </strong>
              </div>
            </header>

            <div class="order-summary">
              <div>
                <span>Quantidade</span>

                <strong>
                  ${Number(
                    order.quantity_eggs || 0
                  )}
                  ovos
                </strong>
              </div>

              <div>
                <span>Data do pedido</span>

                <strong>
                  ${formatOrderDate(
                    order.created_at
                  )}
                </strong>
              </div>

              ${
                order.paid_at
                  ? `
                    <div>
                      <span>
                        Data do pagamento
                      </span>

                      <strong>
                        ${formatOrderDate(
                          order.paid_at
                        )}
                      </strong>
                    </div>
                  `
                  : ''
              }
            </div>

            ${
              order.payment_url &&
              order.payment_status === 'pending'
                ? `
                  <div class="order-payment-action">
                    <a
                      class="button solid"
                      href="${
                        escapeHtml(
                          order.payment_url
                        )
                      }"
                    >
                      Concluir pagamento
                    </a>
                  </div>
                `
                : ''
            }

            <section class="order-documents">
              <h3>Documentos</h3>

              ${orderDocumentCard({
                type: 'receipt',
                label:
                  'Recibo / comprovativo de pagamento',
                status:
                  receipt.status,
                number:
                  receipt.number,
                date:
                  receipt.issuedAt,
                url:
                  receipt.url
              })}

              ${orderDocumentCard({
                type: 'invoice',
                label: 'Fatura',
                status:
                  invoice.status,
                number:
                  invoice.number,
                date:
                  invoice.date,
                url:
                  invoice.url
              })}

              ${
                showCreditNote
                  ? orderDocumentCard({
                      type: 'credit',
                      label:
                        'Nota de crédito',
                      status:
                        creditNote.status,
                      number:
                        creditNote.number,
                      date:
                        creditNote.date,
                      url:
                        creditNote.url
                    })
                  : ''
              }
            </section>

            ${
              technicalOrder
                ? `
                  <div class="technical-order-warning">
                    Encomenda técnica:
                    não preparar, expedir ou cobrar.
                  </div>
                `
                : ''
            }
          </article>
        `;
      }).join('');
  } catch (error) {
    console.error(error);

    ordersList.innerHTML = `
      <div class="form-message error">
        ${
          escapeHtml(
            error.message ||
            'Não foi possível carregar as encomendas.'
          )
        }
      </div>
    `;
  }
}

loadOrders().catch(console.error);
async function loadSubs(){if(!$('#subscriptionsList'))return;const d=await api('/api/my/subscriptions');$('#subscriptionsList').innerHTML=d.subscriptions.length?d.subscriptions.map(s=>`<article><strong>${s.eggs_per_delivery} ovos · ${freq[s.frequency]}</strong><p><span class="status">${substat[s.status]}</span></p></article>`).join(''):'<p>Ainda não existem subscrições.</p>'}loadSubs().catch(console.error);async function profile(){if(!$('#profileForm'))return;await session();const f=$('#profileForm');f.name.value=me.name;f.username.value=me.username||'';f.email.value=me.email;f.notificationsEnabled.checked=!!me.notifications_enabled;f.onsubmit=async e=>{e.preventDefault();const d=new FormData(f);await api('/api/my/profile',{method:'PATCH',body:JSON.stringify({name:d.get('name'),username:d.get('username'),notificationsEnabled:!!d.get('notificationsEnabled')})});notice('Perfil atualizado.')}}profile().catch(console.error);$('#passwordForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget,d=new FormData(f);if(d.get('newPassword')!==d.get('newPasswordConfirmation'))return notice('As palavras-passe não coincidem.');await api('/api/my/password',{method:'PATCH',body:JSON.stringify(Object.fromEntries(d))});f.reset();notice('Palavra-passe alterada.')});const dd=$('#deleteAccountDialog'),di=$('#deleteConfirmation'),db=$('#confirmDeleteAccount'),dm=$('#deleteAccountMessage');$('#openDeleteAccount')?.addEventListener('click',()=>{di.value='';db.disabled=true;dd.showModal();di.focus()});di?.addEventListener('input',()=>db.disabled=di.value!=='ELIMINAR');db?.addEventListener('click',async()=>{if(di.value!=='ELIMINAR')return;db.disabled=true;db.textContent='A eliminar...';try{await api('/api/my/account',{method:'DELETE',body:JSON.stringify({confirmation:di.value})});location.href='/?conta=eliminada'}catch(x){dm.textContent=x.message;db.disabled=false}});if(new URLSearchParams(location.search).has('login'))auth('login');
// Mantem o simbolo do Livro de Reclamacoes pequeno e totalmente visivel no rodape.
function resizeLivroReclamacoesIcon() {
  const title = [...document.querySelectorAll('svg title')].find(node =>
    (node.textContent || '').trim().toUpperCase().includes('LIVRO DE RECLAMA')
  );
  const svg = title?.closest('svg');
  if (!svg) return;

  const link = svg.closest('a');

  svg.setAttribute('width', '44');
  svg.setAttribute('height', '44');
  svg.style.setProperty('width', '44px', 'important');
  svg.style.setProperty('height', '44px', 'important');
  svg.style.setProperty('min-width', '44px', 'important');
  svg.style.setProperty('min-height', '44px', 'important');
  svg.style.setProperty('max-width', '44px', 'important');
  svg.style.setProperty('max-height', '44px', 'important');
  svg.style.setProperty('display', 'block', 'important');
  svg.style.setProperty('flex', '0 0 44px', 'important');
  svg.style.setProperty('overflow', 'visible', 'important');

  if (link) {
    link.style.setProperty('display', 'inline-flex', 'important');
    link.style.setProperty('width', '44px', 'important');
    link.style.setProperty('height', '44px', 'important');
    link.style.setProperty('min-width', '44px', 'important');
    link.style.setProperty('min-height', '44px', 'important');
    link.style.setProperty('align-items', 'center', 'important');
    link.style.setProperty('justify-content', 'center', 'important');
    link.style.setProperty('overflow', 'visible', 'important');
    link.style.setProperty('margin-bottom', '8px', 'important');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', resizeLivroReclamacoesIcon);
} else {
  resizeLivroReclamacoesIcon();
}
/* =========================================================
   ÁREA DE CLIENTE
   ========================================================= */

function customerOrderStatus(order) {
  if (order.payment_status === 'paid') {
    return 'Pagamento recebido';
  }

  if (order.payment_status === 'pending') {
    return 'A aguardar pagamento';
  }

  const labels = {
    pending: 'Pedido recebido',
    confirmed: 'Confirmada',
    ready: 'Pronta',
    completed: 'Concluída',
    cancelled: 'Cancelada',
    expired: 'Expirada'
  };

  return (
    labels[order.status] ||
    order.status ||
    'Em processamento'
  );
}

function customerOrderCard(order) {
  return `
    <article class="customer-panel-card">
      <div>
        <strong>
          ${escapeHtml(
            order.order_number ||
            `Pedido ${order.id}`
          )}
        </strong>

        <small>
          ${formatOrderDate(order.created_at)}
        </small>
      </div>

      <div>
        <strong>
          ${formatOrderMoney(order.total_cents)}
        </strong>

        <small>
          ${escapeHtml(
            customerOrderStatus(order)
          )}
        </small>
      </div>
    </article>
  `;
}

function customerSubscriptionCard(subscription) {
  const frequencyLabel =
    freq[subscription.frequency] ||
    subscription.frequency ||
    'Frequência não indicada';

  const statusLabel =
    substat[subscription.status] ||
    subscription.status ||
    'Estado não indicado';

  return `
    <article class="customer-panel-card">
      <div>
        <strong>
          ${Number(
            subscription.eggs_per_delivery ||
            subscription.eggs ||
            0
          )} ovos
        </strong>

        <small>
          ${escapeHtml(frequencyLabel)}
        </small>
      </div>

      <span class="status">
        ${escapeHtml(statusLabel)}
      </span>
    </article>
  `;
}

function countCustomerDocuments(orders) {
  return orders.reduce(
    (total, order) => {
      const documents =
        order.documents || {};

      const hasReceipt =
        documents.receipt?.status ===
          'available' ||
        order.receipt_status === 'issued';

      const hasInvoice =
        documents.invoice?.status ===
          'available' ||
        order.invoice_status ===
          'available';

      const hasCreditNote =
        documents.creditNote?.status ===
          'available' ||
        order.credit_note_status ===
          'available';

      return (
        total +
        Number(hasReceipt) +
        Number(hasInvoice) +
        Number(hasCreditNote)
      );
    },
    0
  );
}

function openCustomerView(
  viewName,
  updateAddress = true
) {
  const targetPanel =
    document.querySelector(
      `#view-${viewName}`
    );

  if (!targetPanel) {
    return;
  }

  document
    .querySelectorAll(
      '.customer-nav-button'
    )
    .forEach(button => {
      const selected =
        button.dataset.view === viewName;

      button.classList.toggle(
        'active',
        selected
      );

      if (selected) {
        button.setAttribute(
          'aria-current',
          'page'
        );
      } else {
        button.removeAttribute(
          'aria-current'
        );
      }
    });

  document
    .querySelectorAll('.customer-view')
    .forEach(panel => {
      panel.classList.toggle(
        'active',
        panel === targetPanel
      );
    });

  if (updateAddress) {
    history.pushState(
      {
        customerView: viewName
      },
      '',
      `#${viewName}`
    );
  }
}

function getCustomerViewFromAddress() {
  const requestedView =
    location.hash
      .replace('#', '')
      .trim();

  const allowedViews = [
    'summary',
    'orders',
    'subscriptions',
    'profile',
    'fiscal',
    'addresses',
    'security'
  ];

  return allowedViews.includes(
    requestedView
  )
    ? requestedView
    : 'summary';
}

async function loadCustomerAreaData() {
  const [
    ordersResponse,
    subscriptionsResponse,
    authenticationResponse
  ] = await Promise.all([
    api('/api/my/orders'),
    api('/api/my/subscriptions'),
    api('/api/auth/me')
  ]);

  const orders =
    Array.isArray(ordersResponse.orders)
      ? ordersResponse.orders
      : [];

  const subscriptions =
    Array.isArray(
      subscriptionsResponse.subscriptions
    )
      ? subscriptionsResponse.subscriptions
      : [];

  const customer =
    authenticationResponse.customer ||
    null;

  const summaryOrders =
    document.querySelector(
      '#summaryOrders'
    );

  const summarySubscriptions =
    document.querySelector(
      '#summarySubscriptions'
    );

  const summaryDocuments =
    document.querySelector(
      '#summaryDocuments'
    );

  const recentOrders =
    document.querySelector(
      '#customerRecentOrders'
    );

  if (summaryOrders) {
    summaryOrders.textContent =
      String(orders.length);
  }

  if (summarySubscriptions) {
    summarySubscriptions.textContent =
      String(subscriptions.length);
  }

  if (summaryDocuments) {
    summaryDocuments.textContent =
      String(
        countCustomerDocuments(orders)
      );
  }

  if (recentOrders) {
    recentOrders.innerHTML =
      orders.length
        ? orders
            .slice(0, 3)
            .map(customerOrderCard)
            .join('')
        : `
            <p>
              Ainda não existem encomendas.
            </p>
          `;
  }

  const ordersPanel =
    document.querySelector(
      '#dashboardOrders'
    );

  if (ordersPanel) {
    ordersPanel.innerHTML = `
      <div class="customer-panel-heading">
        <p>
          ${orders.length}
          ${
            orders.length === 1
              ? 'encomenda'
              : 'encomendas'
          }
        </p>

        <a
          class="customer-panel-action"
          href="/encomendas.html"
        >
          Ver tudo
        </a>
      </div>

      ${
        orders.length
          ? orders
              .map(customerOrderCard)
              .join('')
          : `
              <p>
                Ainda não existem encomendas.
              </p>
            `
      }
    `;
  }

  const subscriptionsPanel =
    document.querySelector(
      '#dashboardSubscriptions'
    );

  if (subscriptionsPanel) {
    subscriptionsPanel.innerHTML = `
      <div class="customer-panel-heading">
        <p>
          ${subscriptions.length}
          ${
            subscriptions.length === 1
              ? 'subscrição'
              : 'subscrições'
          }
        </p>

        <a
          class="customer-panel-action"
          href="/subscricoes.html"
        >
          Ver e gerir
        </a>
      </div>

      ${
        subscriptions.length
          ? subscriptions
              .map(
                customerSubscriptionCard
              )
              .join('')
          : `
              <p>
                Ainda não existem subscrições.
              </p>

              <a
                class="button solid"
                href="/produtos.html"
              >
                Criar subscrição
              </a>
            `
      }
    `;
  }

  const profilePanel =
    document.querySelector(
      '#dashboardProfile'
    );

  if (
    profilePanel &&
    customer
  ) {
    profilePanel.innerHTML = `
      <article class="customer-profile-card">
        <p>
          <strong>Nome</strong><br>
          ${escapeHtml(customer.name || '')}
        </p>

        <p>
          <strong>Nome de utilizador</strong><br>
          ${escapeHtml(
            customer.username || ''
          )}
        </p>

        <p>
          <strong>Email</strong><br>
          ${escapeHtml(customer.email || '')}
        </p>

        <a
          class="button outline"
          href="/perfil.html"
        >
          Editar perfil
        </a>
      </article>
    `;
  }
}

function initializeCustomerArea() {
  const customerPage =
    document.querySelector(
      '.customer-page'
    );

  if (!customerPage) {
    return;
  }

  document
    .querySelectorAll(
      '.customer-nav-button'
    )
    .forEach(button => {
      button.addEventListener(
        'click',
        () => {
          openCustomerView(
            button.dataset.view
          );
        }
      );
    });

  window.addEventListener(
    'popstate',
    () => {
      openCustomerView(
        getCustomerViewFromAddress(),
        false
      );
    }
  );

  openCustomerView(
    getCustomerViewFromAddress(),
    false
  );

  loadCustomerAreaData()
    .catch(error => {
      console.error(
        'Erro ao carregar a área de cliente:',
        error
      );

      const recentOrders =
        document.querySelector(
          '#customerRecentOrders'
        );

      if (recentOrders) {
        recentOrders.innerHTML = `
          <p class="form-message error">
            Não foi possível carregar a informação.
          </p>
        `;
      }
    });
}

if (
  document.readyState === 'loading'
) {
  document.addEventListener(
    'DOMContentLoaded',
    initializeCustomerArea,
    {
      once: true
    }
  );
} else {
  initializeCustomerArea();
}
/* =========================================================
   PERFIL
   ========================================================= */

async function loadCustomerProfile() {

  const profileForm =
    document.querySelector(
      '#customerProfileForm'
    );

  if (!profileForm) {
    return;
  }

  const response =
    await api(
      '/api/my/profile-details'
    );

  const profile =
    response.profile;

  profileForm.name.value =
    profile.name || '';

  profileForm.username.value =
    profile.username || '';

  profileForm.email.value =
    profile.email || '';

  profileForm.phone.value =
    profile.phone || '';

  profileForm.notificationsEnabled.checked =
    Boolean(profile.notificationsEnabled);

  const avatarPreview =
    document.querySelector(
      '#customerAvatarPreview'
    );

  const avatarInput =
    document.querySelector(
      '#customerAvatarInput'
    );

  const removeAvatar =
    document.querySelector(
      '#removeCustomerAvatar'
    );

  const profileMessage =
    document.querySelector(
      '#customerProfileMessage'
    );

  let selectedAvatar = null;
  let removeCurrentAvatar = false;

  function applyAvatarEverywhere(url) {
    const previewTargets = [
      avatarPreview,
      document.querySelector(
        '.customer-avatar'
      ),
      document.querySelector(
        '#avatarButton .person-icon'
      )
    ].filter(Boolean);

    for (const target of previewTargets) {
      if (url) {
        target.innerHTML = `
          <img
            src="${url}"
            alt="Fotografia do perfil"
          >
        `;

        target.classList.add(
          'has-profile-photo'
        );
      } else {
        target.classList.remove(
          'has-profile-photo'
        );

        if (target === avatarPreview) {
          target.innerHTML = `
            <span aria-hidden="true">
              ○
            </span>
          `;
        }
      }
    }
  }

  if (
    profile.avatarAvailable &&
    profile.avatarUrl
  ) {
    applyAvatarEverywhere(
      profile.avatarUrl
    );

    if (removeAvatar) {
      removeAvatar.hidden = false;
    }
  }

  avatarInput?.addEventListener(
    'change',
    event => {
      const file =
        event.target.files?.[0];

      if (!file) {
        return;
      }

      const permittedTypes = [
        'image/jpeg',
        'image/png',
        'image/webp'
      ];

      if (
        !permittedTypes.includes(
          file.type
        )
      ) {
        event.target.value = '';

        if (profileMessage) {
          profileMessage.textContent =
            'Escolhe uma imagem JPEG, PNG ou WebP.';
        }

        return;
      }

      if (
        file.size >
        5 * 1024 * 1024
      ) {
        event.target.value = '';

        if (profileMessage) {
          profileMessage.textContent =
            'A fotografia não pode ultrapassar 5 MB.';
        }

        return;
      }

      selectedAvatar = file;
      removeCurrentAvatar = false;

      const temporaryUrl =
        URL.createObjectURL(file);

      applyAvatarEverywhere(
        temporaryUrl
      );

      if (removeAvatar) {
        removeAvatar.hidden = false;
      }

      if (profileMessage) {
        profileMessage.textContent =
          'Fotografia selecionada. Carrega em Guardar perfil.';
      }
    }
  );

  removeAvatar?.addEventListener(
    'click',
    () => {
      selectedAvatar = null;
      removeCurrentAvatar = true;

      if (avatarInput) {
        avatarInput.value = '';
      }

      applyAvatarEverywhere(null);
      removeAvatar.hidden = true;

      if (profileMessage) {
        profileMessage.textContent =
          'A fotografia será removida ao guardar.';
      }
    }
  );

  profileForm.addEventListener(
    'submit',
    async event => {
      event.preventDefault();

      const formData =
        new FormData(profileForm);

      const submitButton =
        profileForm.querySelector(
          'button[type="submit"]'
        );

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent =
          'A guardar...';
      }

try {

  const profileUpdate =
    await api(
      '/api/my/profile-details',
      {
        method: 'PATCH',
        body: JSON.stringify({
          name:
            String(
              formData.get('name') || ''
            ).trim(),

          username:
            String(
              formData.get('username') || ''
            ).trim(),

          phone:
            String(
              formData.get('phone') || ''
            ).trim(),

          notificationsEnabled:
            formData.get(
              'notificationsEnabled'
            ) === 'on'
        })
      }
    );

const updatedCustomer =
  profileUpdate.profile ||
  profileUpdate.customer ||
  {
    name:
      String(
        formData.get('name') || ''
      ).trim(),

    username:
      String(
        formData.get(
          'username'
        ) || ''
      ).trim(),

    email:
      profileForm.email?.value ||
      ''
  };

const displayName =
  updatedCustomer.username ||
  updatedCustomer.name ||
  'Cliente';

/*
 * Atualiza a variável global usada
 * pelo restante website.
 */
me = {
  ...(me || {}),
  ...updatedCustomer,
  name:
    updatedCustomer.name ||
    String(
      formData.get('name') || ''
    ).trim(),

  username:
    updatedCustomer.username ||
    String(
      formData.get(
        'username'
      ) || ''
    ).trim()
};

/*
 * Atualiza imediatamente todos os locais
 * onde o nome é apresentado.
 */
const menuName =
  document.querySelector(
    '#menuName'
  );

const menuEmail =
  document.querySelector(
    '#menuEmail'
  );

const sidebarCustomerName =
  document.querySelector(
    '#sidebarCustomerName'
  );

const welcomeTitle =
  document.querySelector(
    '#welcomeTitle'
  );

if (menuName) {
  menuName.textContent =
    displayName;
}

if (menuEmail) {
  menuEmail.textContent =
    updatedCustomer.email ||
    profileForm.email?.value ||
    '';
}

if (sidebarCustomerName) {
  sidebarCustomerName.textContent =
    displayName;
}
const avatarUsername =
  document.querySelector(
    '.avatar-username'
  );

if (avatarUsername) {
  avatarUsername.textContent =
    displayName;
}

if (welcomeTitle) {
  welcomeTitle.textContent =
    `Olá, ${displayName}`;
}

if (selectedAvatar) {

  const response =
    await fetch(
      '/api/my/avatar',
      {
        method: 'POST',
        credentials:
          'same-origin',

        headers: {
          'Content-Type':
            selectedAvatar.type
        },

        body:
          await selectedAvatar.arrayBuffer()
      }
    );

          const result =
            await response.json();

          if (
            !response.ok ||
            result.success === false
          ) {
            throw new Error(
              result.error ||
              'Não foi possível guardar a fotografia.'
            );
          }

          if (result.avatarUrl) {
            applyAvatarEverywhere(
              `${
                result.avatarUrl
              }?v=${Date.now()}`
            );
          }

          selectedAvatar = null;
        }

        if (removeCurrentAvatar) {
          const response =
            await fetch(
              '/api/my/avatar',
              {
                method: 'DELETE',
                credentials:
                  'same-origin',
                headers: {
                  Accept:
                    'application/json'
                }
              }
            );

          const result =
            await response.json();

          if (
            !response.ok ||
            result.success === false
          ) {
            throw new Error(
              result.error ||
              'Não foi possível remover a fotografia.'
            );
          }

          removeCurrentAvatar = false;
          applyAvatarEverywhere(null);
        }

        if (profileMessage) {
          profileMessage.textContent =
            'Perfil atualizado.';
        }
      } catch (error) {
        console.error(
          'Erro ao guardar o perfil:',
          error
        );

        if (profileMessage) {
          profileMessage.textContent =
            error.message ||
            'Não foi possível guardar o perfil.';
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent =
            'Guardar perfil';
        }
      }
    }
  );
}

/* =========================================================
   DADOS FISCAIS
   ========================================================= */

async function loadFiscalProfile() {
  const fiscalForm =
    document.querySelector(
      '#customerFiscalForm'
    );

  if (!fiscalForm) {
    return;
  }

  const message =
    document.querySelector(
      '#customerFiscalMessage'
    );

  try {
    const response = await api(
      '/api/my/fiscal-profile'
    );

    const fiscal =
      response.fiscalProfile || {};

    if (fiscalForm.customerType) {
      fiscalForm.customerType.value =
        fiscal.customer_type ||
        'individual';
    }

    if (fiscalForm.fiscalName) {
      fiscalForm.fiscalName.value =
        fiscal.fiscal_name || '';
    }

    if (fiscalForm.taxNumber) {
      fiscalForm.taxNumber.value =
        fiscal.tax_number || '';
    }

    if (fiscalForm.billingEmail) {
      fiscalForm.billingEmail.value =
        fiscal.billing_email || '';
    }

    if (fiscalForm.fiscalCountry) {
      fiscalForm.fiscalCountry.value =
        fiscal.fiscal_country || 'PT';
    }
  } catch (error) {
    console.error(
      'Erro ao carregar os dados fiscais:',
      error
    );

    if (message) {
      message.textContent =
        error.message ||
        'Não foi possível carregar os dados fiscais.';
    }
  }

  fiscalForm.addEventListener(
    'submit',
    async event => {
      event.preventDefault();

      const formData =
        new FormData(fiscalForm);

      if (message) {
        message.textContent =
          'A guardar...';
      }

      try {
        await api(
          '/api/my/fiscal-profile',
          {
            method: 'PUT',
            body: JSON.stringify({
              customerType:
                formData.get(
                  'customerType'
                ),

              fiscalName:
                formData.get(
                  'fiscalName'
                ),

              taxNumber:
                formData.get(
                  'taxNumber'
                ),

              billingEmail:
                formData.get(
                  'billingEmail'
                ),

              fiscalCountry:
                formData.get(
                  'fiscalCountry'
                ) || 'PT'
            })
          }
        );

        if (message) {
          message.textContent =
            'Dados fiscais guardados.';
        }
      } catch (error) {
        console.error(
          'Erro ao guardar os dados fiscais:',
          error
        );

        if (message) {
          message.textContent =
            error.message ||
            'Não foi possível guardar os dados fiscais.';
        }
      }
    }
  );
}

/* =========================================================
   CORREÇÃO DA ÁREA DE CLIENTE
   Navegação lateral e carregamento independente
   ========================================================= */

(function fixCustomerArea() {
  const customerPage =
    document.querySelector(
      '.customer-page'
    );

  if (!customerPage) {
    return;
  }

  const allowedViews = [
    'summary',
    'orders',
    'subscriptions',
    'profile',
    'fiscal',
    'addresses',
    'security'
  ];

  const frequencyLabels = {
    weekly: 'Semanal',
    biweekly: 'Quinzenal',
    monthly: 'Mensal'
  };

  const subscriptionStatusLabels = {
    requested:
      'A aguardar aprovação',
    active: 'Ativa',
    paused: 'Pausada',
    cancelled: 'Cancelada',
    rejected: 'Recusada'
  };

  function escapeCustomerText(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function showCustomerView(
    viewName,
    updateAddress = true
  ) {
    const safeView =
      allowedViews.includes(viewName)
        ? viewName
        : 'summary';

    const targetPanel =
      document.querySelector(
        `#view-${safeView}`
      );

    if (!targetPanel) {
      console.error(
        `Painel inexistente: view-${safeView}`
      );
      return;
    }

    document
      .querySelectorAll(
        '.customer-view'
      )
      .forEach(panel => {
        const selected =
          panel === targetPanel;

        panel.classList.toggle(
          'active',
          selected
        );

        panel.hidden = !selected;
      });

    document
      .querySelectorAll(
        '.customer-nav-button[data-view]'
      )
      .forEach(button => {
        const selected =
          button.dataset.view ===
          safeView;

        button.classList.toggle(
          'active',
          selected
        );

        if (selected) {
          button.setAttribute(
            'aria-current',
            'page'
          );
        } else {
          button.removeAttribute(
            'aria-current'
          );
        }
      });

    if (updateAddress) {
      history.replaceState(
        {
          customerView: safeView
        },
        '',
        `#${safeView}`
      );
    }
  }

  /*
   * Evento delegado.
   * Funciona mesmo que outro código volte
   * a configurar os botões.
   */
  document.addEventListener(
    'click',
    event => {
      const button =
        event.target.closest(
          '.customer-nav-button[data-view]'
        );

      if (!button) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      showCustomerView(
        button.dataset.view
      );
    },
    true
  );

  window.addEventListener(
    'popstate',
    () => {
      const requestedView =
        location.hash
          .replace('#', '')
          .trim();

      showCustomerView(
        requestedView,
        false
      );
    }
  );

  async function customerRequest(path) {
    const response = await fetch(
      path,
      {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: {
          Accept: 'application/json'
        }
      }
    );

    let data;

    try {
      data = await response.json();
    } catch {
      throw new Error(
        `O servidor devolveu uma resposta inválida em ${path}.`
      );
    }

    if (
      !response.ok ||
      data.success === false
    ) {
      throw new Error(
        data.error ||
        `Erro ${response.status} em ${path}.`
      );
    }

    return data;
  }

  function formatCustomerMoney(cents) {
    return new Intl.NumberFormat(
      'pt-PT',
      {
        style: 'currency',
        currency: 'EUR'
      }
    ).format(
      Number(cents || 0) / 100
    );
  }

  function formatCustomerDate(value) {
    if (!value) {
      return '';
    }

    const normalized =
      String(value).includes('T')
        ? String(value)
        : String(value).replace(
            ' ',
            'T'
          );

    const date =
      new Date(normalized);

    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return new Intl.DateTimeFormat(
      'pt-PT',
      {
        dateStyle: 'short'
      }
    ).format(date);
  }

  function getCustomerOrderStatus(
    order
  ) {
    if (
      order.payment_status === 'paid'
    ) {
      return 'Pagamento recebido';
    }

    if (
      order.payment_status ===
      'pending'
    ) {
      return 'A aguardar pagamento';
    }

    const labels = {
      pending: 'Pedido recebido',
      confirmed: 'Confirmada',
      ready: 'Pronta para entrega',
      completed: 'Concluída',
      cancelled: 'Cancelada',
      expired: 'Expirada'
    };

    return (
      labels[order.status] ||
      order.status ||
      'Em processamento'
    );
  }

  function renderCustomerOrder(order) {
    const reference =
      order.order_number ||
      `Pedido ${order.id || ''}`;

    return `
      <article class="customer-panel-card">
        <div>
          <strong>
            ${escapeCustomerText(reference)}
          </strong>

          <small>
            ${escapeCustomerText(
              formatCustomerDate(
                order.created_at
              )
            )}
          </small>
        </div>

        <div>
          <strong>
            ${escapeCustomerText(
              formatCustomerMoney(
                order.total_cents
              )
            )}
          </strong>

          <small>
            ${escapeCustomerText(
              getCustomerOrderStatus(
                order
              )
            )}
          </small>
        </div>
      </article>
    `;
  }

  function countAvailableDocuments(
    orders
  ) {
    return orders.reduce(
      (total, order) => {
        const documents =
          order.documents || {};

        const receiptAvailable =
          documents.receipt?.status ===
            'available' ||
          order.receipt_status ===
            'issued';

        const invoiceAvailable =
          documents.invoice?.status ===
            'available' ||
          order.invoice_status ===
            'available';

        const creditNoteAvailable =
          documents.creditNote?.status ===
            'available' ||
          order.credit_note_status ===
            'available';

        return (
          total +
          Number(receiptAvailable) +
          Number(invoiceAvailable) +
          Number(
            creditNoteAvailable
          )
        );
      },
      0
    );
  }

  async function loadAuthenticationData() {
    try {
      const response =
        await customerRequest(
          '/api/auth/me'
        );

      const customer =
        response.customer || null;

      if (
        !response.authenticated ||
        !customer
      ) {
        location.href = '/?login=1';
        return;
      }

      me = customer;

      const displayName =
        customer.username ||
        customer.name ||
        'Cliente';

      document.body.classList.add(
        'authenticated'
      );

      const welcomeTitle =
        document.querySelector(
          '#welcomeTitle'
        );

      const sidebarName =
        document.querySelector(
          '#sidebarCustomerName'
        );

      const menuName =
        document.querySelector(
          '#menuName'
        );

      const menuEmail =
        document.querySelector(
          '#menuEmail'
        );

      if (welcomeTitle) {
        welcomeTitle.textContent =
          `Olá, ${displayName}`;
      }

      if (sidebarName) {
        sidebarName.textContent =
          displayName;
      }

      if (menuName) {
        menuName.textContent =
          displayName;
      }

      if (menuEmail) {
        menuEmail.textContent =
          customer.email || '';
      }
    } catch (error) {
      console.error(
        'Erro ao carregar a sessão:',
        error
      );
    }
  }

  async function loadOrdersData() {
    const summaryOrders =
      document.querySelector(
        '#summaryOrders'
      );

    const summaryDocuments =
      document.querySelector(
        '#summaryDocuments'
      );

    const recentOrders =
      document.querySelector(
        '#customerRecentOrders'
      );

    const ordersPanel =
      document.querySelector(
        '#dashboardOrders'
      );

    try {
      const response =
        await customerRequest(
          '/api/my/orders'
        );

      const orders =
        Array.isArray(response.orders)
          ? response.orders
          : [];

      if (summaryOrders) {
        summaryOrders.textContent =
          String(orders.length);
      }

      if (summaryDocuments) {
        summaryDocuments.textContent =
          String(
            countAvailableDocuments(
              orders
            )
          );
      }

      const emptyContent = `
        <p>
          Ainda não existem encomendas.
        </p>
      `;

      if (recentOrders) {
        recentOrders.innerHTML =
          orders.length
            ? orders
                .slice(0, 3)
                .map(
                  renderCustomerOrder
                )
                .join('')
            : emptyContent;
      }

      if (ordersPanel) {
        ordersPanel.innerHTML =
          orders.length
            ? orders
                .map(
                  renderCustomerOrder
                )
                .join('')
            : `
                ${emptyContent}

                <a
                  class="button solid"
                  href="/produtos.html#ovos"
                >
                  Fazer novo pedido
                </a>
              `;
      }
    } catch (error) {
      console.error(
        'Erro ao carregar encomendas:',
        error
      );

      if (summaryOrders) {
        summaryOrders.textContent = '0';
      }

      if (summaryDocuments) {
        summaryDocuments.textContent =
          '0';
      }

      const errorContent = `
        <p class="form-message error">
          Não foi possível carregar as encomendas.
          ${escapeCustomerText(
            error.message
          )}
        </p>
      `;

      if (recentOrders) {
        recentOrders.innerHTML =
          errorContent;
      }

      if (ordersPanel) {
        ordersPanel.innerHTML =
          errorContent;
      }
    }
  }

  async function loadSubscriptionsData() {
    const summarySubscriptions =
      document.querySelector(
        '#summarySubscriptions'
      );

    const subscriptionsPanel =
      document.querySelector(
        '#dashboardSubscriptions'
      );

    try {
      const response =
        await customerRequest(
          '/api/my/subscriptions'
        );

      const subscriptions =
        Array.isArray(
          response.subscriptions
        )
          ? response.subscriptions
          : [];

      if (summarySubscriptions) {
        summarySubscriptions.textContent =
          String(subscriptions.length);
      }

      if (!subscriptionsPanel) {
        return;
      }

      if (!subscriptions.length) {
        subscriptionsPanel.innerHTML = `
          <p>
            Ainda não existem subscrições.
          </p>

          <a
            class="button solid"
            href="/produtos.html"
          >
            Criar subscrição
          </a>
        `;

        return;
      }

      subscriptionsPanel.innerHTML =
        subscriptions
          .map(subscription => {
            const eggs =
              Number(
                subscription
                  .eggs_per_delivery ||
                subscription.eggs ||
                0
              );

            const frequency =
              frequencyLabels[
                subscription.frequency
              ] ||
              subscription.frequency ||
              'Frequência não indicada';

            const state =
              subscriptionStatusLabels[
                subscription.status
              ] ||
              subscription.status ||
              'Estado não indicado';

            return `
              <article
                class="customer-panel-card"
              >
                <div>
                  <strong>
                    ${eggs} ovos
                  </strong>

                  <small>
                    ${escapeCustomerText(
                      frequency
                    )}
                  </small>
                </div>

                <span class="status">
                  ${escapeCustomerText(
                    state
                  )}
                </span>
              </article>
            `;
          })
          .join('');
    } catch (error) {
      console.error(
        'Erro ao carregar subscrições:',
        error
      );

      if (summarySubscriptions) {
        summarySubscriptions.textContent =
          '0';
      }

      if (subscriptionsPanel) {
        subscriptionsPanel.innerHTML = `
          <p class="form-message error">
            Não foi possível carregar as subscrições.
            ${escapeCustomerText(
              error.message
            )}
          </p>
        `;
      }
    }
  }

  async function initializeCustomerFix() {
    const requestedView =
      location.hash
        .replace('#', '')
        .trim();

    showCustomerView(
      allowedViews.includes(
        requestedView
      )
        ? requestedView
        : 'summary',
      false
    );

    /*
     * Cada chamada é independente.
     * Uma API com erro já não bloqueia
     * as restantes secções.
     */
    await Promise.allSettled([
      loadAuthenticationData(),
      loadOrdersData(),
      loadSubscriptionsData()
    ]);

    loadCustomerProfile()
      .catch(error => {
        console.error(
          'Erro ao carregar o perfil:',
          error
        );
      });

    loadFiscalProfile()
      .catch(error => {
        console.error(
          'Erro fiscal:',
          error
        );
      });
  }

  if (
    document.readyState === 'loading'
  ) {
    document.addEventListener(
      'DOMContentLoaded',
      initializeCustomerFix,
      {
        once: true
      }
    );
  } else {
    initializeCustomerFix();
  }
})();
/* =========================================================
   MORADAS
   ========================================================= */

function initializeCustomerAddresses() {
  const addressForm =
    document.querySelector(
      '#billingAddressForm'
    );

  if (!addressForm) {
    return;
  }

  const differentCheckbox =
    document.querySelector(
      '#billingAddressDifferent'
    );

  const billingBlock =
    document.querySelector(
      '#billingAddressBlock'
    );

  const addressMessage =
    document.querySelector(
      '#customerAddressMessage'
    );

  if (
    !differentCheckbox ||
    !billingBlock
  ) {
    return;
  }

  function updateBillingVisibility() {
    const showBillingAddress =
      differentCheckbox.checked;

    billingBlock.hidden =
      !showBillingAddress;

    billingBlock.classList.toggle(
      'visible',
      showBillingAddress
    );

    /*
     * Os campos de faturação só são obrigatórios
     * quando a morada é diferente.
     */
    const requiredBillingFields = [
      'addressLine1',
      'postalCode',
      'locality'
    ];

    for (
      const fieldName
      of requiredBillingFields
    ) {
      const field =
        addressForm.elements.namedItem(
          fieldName
        );

      if (field) {
        field.required =
          showBillingAddress;
      }
    }

    if (showBillingAddress) {
      const firstBillingField =
        addressForm.elements.namedItem(
          'addressLine1'
        );

      window.requestAnimationFrame(
        () => {
          firstBillingField?.focus({
            preventScroll: true
          });
        }
      );
    }
  }

  differentCheckbox.addEventListener(
    'change',
    updateBillingVisibility
  );

  /*
   * Aplica o estado inicial, incluindo quando
   * os dados guardados marcam a caixa.
   */
  updateBillingVisibility();

  addressForm.addEventListener(
    'submit',
    async event => {
      event.preventDefault();

      const submitButton =
        addressForm.querySelector(
          'button[type="submit"]'
        );

      const formData =
        new FormData(addressForm);

      const billingIsDifferent =
        differentCheckbox.checked;

      /*
       * Se a faturação for igual à entrega,
       * copia os dados de entrega para os
       * campos de faturação enviados à API.
       */
      const deliveryAddress = {
        addressLine1:
          String(
            formData.get(
              'shippingAddressLine1'
            ) || ''
          ).trim(),

        addressLine2:
          String(
            formData.get(
              'shippingAddressLine2'
            ) || ''
          ).trim(),

        postalCode:
          String(
            formData.get(
              'shippingPostalCode'
            ) || ''
          ).trim(),

        locality:
          String(
            formData.get(
              'shippingLocality'
            ) || ''
          ).trim(),

        municipality:
          String(
            formData.get(
              'shippingMunicipality'
            ) || ''
          ).trim(),

        district:
          String(
            formData.get(
              'shippingDistrict'
            ) || ''
          ).trim()
      };

      const billingAddress =
        billingIsDifferent
          ? {
              addressLine1:
                String(
                  formData.get(
                    'addressLine1'
                  ) || ''
                ).trim(),

              addressLine2:
                String(
                  formData.get(
                    'addressLine2'
                  ) || ''
                ).trim(),

              postalCode:
                String(
                  formData.get(
                    'postalCode'
                  ) || ''
                ).trim(),

              locality:
                String(
                  formData.get(
                    'locality'
                  ) || ''
                ).trim(),

              municipality:
                String(
                  formData.get(
                    'municipality'
                  ) || ''
                ).trim(),

              district:
                String(
                  formData.get(
                    'district'
                  ) || ''
                ).trim()
            }
          : {
              ...deliveryAddress
            };

      if (
        !deliveryAddress.addressLine1 ||
        !deliveryAddress.postalCode ||
        !deliveryAddress.locality
      ) {
        if (addressMessage) {
          addressMessage.textContent =
            'Preenche a rua, o código postal e a localidade da morada de entrega.';
        }

        return;
      }

      if (
        billingIsDifferent &&
        (
          !billingAddress.addressLine1 ||
          !billingAddress.postalCode ||
          !billingAddress.locality
        )
      ) {
        if (addressMessage) {
          addressMessage.textContent =
            'Preenche a rua, o código postal e a localidade da morada de faturação.';
        }

        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent =
          'A guardar...';
      }

      if (addressMessage) {
        addressMessage.textContent = '';
      }

      try {
        await api(
          '/api/my/addresses',
          {
            method: 'PUT',
            body: JSON.stringify({
              billingAddressDifferent:
                billingIsDifferent,

              shippingAddress: {
                addressLine1:
                  deliveryAddress
                    .addressLine1,

                addressLine2:
                  deliveryAddress
                    .addressLine2,

                postalCode:
                  deliveryAddress
                    .postalCode,

                locality:
                  deliveryAddress
                    .locality,

                municipality:
                  deliveryAddress
                    .municipality,

                district:
                  deliveryAddress
                    .district,

                country: 'PT'
              },

              billingAddress: {
                addressLine1:
                  billingAddress
                    .addressLine1,

                addressLine2:
                  billingAddress
                    .addressLine2,

                postalCode:
                  billingAddress
                    .postalCode,

                locality:
                  billingAddress
                    .locality,

                municipality:
                  billingAddress
                    .municipality,

                district:
                  billingAddress
                    .district,

                country: 'PT'
              }
            })
          }
        );

        if (addressMessage) {
          addressMessage.textContent =
            'Moradas guardadas.';
        }
      } catch (error) {
        console.error(
          'Erro ao guardar as moradas:',
          error
        );

        if (addressMessage) {
          addressMessage.textContent =
            error.message ||
            'Não foi possível guardar as moradas.';
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent =
            'Guardar moradas';
        }
      }
    }
  );
}

if (
  document.readyState === 'loading'
) {
  document.addEventListener(
    'DOMContentLoaded',
    initializeCustomerAddresses,
    {
      once: true
    }
  );
} else {
  initializeCustomerAddresses();
}
/* =========================================================
   SEGURANÇA E PALAVRA-PASSE
   ========================================================= */

function initializeCustomerPasswordForm() {
  const form =
    document.querySelector(
      '#customerPasswordForm'
    );

  if (!form) {
    return;
  }

  const newPassword =
    document.querySelector(
      '#customerNewPassword'
    );

  const confirmation =
    document.querySelector(
      '#customerNewPasswordConfirmation'
    );

  const requirements =
    document.querySelector(
      '#newPasswordRequirements'
    );

  const matchMessage =
    document.querySelector(
      '#passwordMatchMessage'
    );

  const formMessage =
    document.querySelector(
      '#customerPasswordMessage'
    );

  const submitButton =
    document.querySelector(
      '#customerPasswordSubmit'
    );

  if (
    !newPassword ||
    !confirmation
  ) {
    return;
  }

  const MIN_PASSWORD_LENGTH = 8;
  const MAX_PASSWORD_LENGTH = 72;

  function setFeedback(
    element,
    state,
    text
  ) {
    if (!element) {
      return;
    }

    element.classList.remove(
      'neutral',
      'valid',
      'invalid'
    );

    element.classList.add(state);
    element.textContent = text;
  }

  function inspectPassword(value) {
    const hasMinimumLength =
      value.length >=
      MIN_PASSWORD_LENGTH;

    const respectsMaximumLength =
      value.length <=
      MAX_PASSWORD_LENGTH;

    const hasLetter =
      /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(
        value
      );

    const hasNumber =
      /\d/.test(value);

    const hasNoOuterSpaces =
      value === value.trim();

    return {
      valid:
        hasMinimumLength &&
        respectsMaximumLength &&
        hasLetter &&
        hasNumber &&
        hasNoOuterSpaces,

      hasMinimumLength,
      respectsMaximumLength,
      hasLetter,
      hasNumber,
      hasNoOuterSpaces
    };
  }

  function validateNewPassword(
    showEmptyError = false
  ) {
    const value =
      newPassword.value;

    if (!value) {
      setFeedback(
        requirements,
        showEmptyError
          ? 'invalid'
          : 'neutral',
        showEmptyError
          ? 'Introduz uma nova palavra-passe.'
          : 'Usa entre 8 e 72 caracteres, incluindo pelo menos uma letra e um algarismo. Podes utilizar símbolos, mas não espaços no início ou no fim.'
      );

      newPassword.removeAttribute(
        'aria-invalid'
      );

      if (showEmptyError) {
        newPassword.setAttribute(
          'aria-invalid',
          'true'
        );
      }

      return false;
    }

    const result =
      inspectPassword(value);

    if (result.valid) {
      setFeedback(
        requirements,
        'valid',
        'A palavra-passe cumpre todos os requisitos.'
      );

      newPassword.setAttribute(
        'aria-invalid',
        'false'
      );

      return true;
    }

    const failures = [];

    if (!result.hasMinimumLength) {
      failures.push(
        `mínimo de ${MIN_PASSWORD_LENGTH} caracteres`
      );
    }

    if (
      !result.respectsMaximumLength
    ) {
      failures.push(
        `máximo de ${MAX_PASSWORD_LENGTH} caracteres`
      );
    }

    if (!result.hasLetter) {
      failures.push(
        'pelo menos uma letra'
      );
    }

    if (!result.hasNumber) {
      failures.push(
        'pelo menos um algarismo'
      );
    }

    if (!result.hasNoOuterSpaces) {
      failures.push(
        'sem espaços no início ou no fim'
      );
    }

    setFeedback(
      requirements,
      'invalid',
      `Falta cumprir: ${failures.join(
        '; '
      )}.`
    );

    newPassword.setAttribute(
      'aria-invalid',
      'true'
    );

    return false;
  }

  function validateConfirmation(
    showEmptyError = false
  ) {
    const passwordValue =
      newPassword.value;

    const confirmationValue =
      confirmation.value;

    if (!confirmationValue) {
      setFeedback(
        matchMessage,
        showEmptyError
          ? 'invalid'
          : 'neutral',
        showEmptyError
          ? 'Confirma a nova palavra-passe.'
          : 'Repete exatamente a nova palavra-passe.'
      );

      confirmation.removeAttribute(
        'aria-invalid'
      );

      if (showEmptyError) {
        confirmation.setAttribute(
          'aria-invalid',
          'true'
        );
      }

      return false;
    }

    if (
      confirmationValue !==
      passwordValue
    ) {
      setFeedback(
        matchMessage,
        'invalid',
        'As palavras-passe não coincidem.'
      );

      confirmation.setAttribute(
        'aria-invalid',
        'true'
      );

      return false;
    }

    setFeedback(
      matchMessage,
      'valid',
      'As palavras-passe coincidem.'
    );

    confirmation.setAttribute(
      'aria-invalid',
      'false'
    );

    return true;
  }

  function updateSubmitState() {
    const passwordIsValid =
      inspectPassword(
        newPassword.value
      ).valid;

    const confirmationIsValid =
      confirmation.value.length > 0 &&
      confirmation.value ===
        newPassword.value;

    if (submitButton) {
      submitButton.disabled =
        !passwordIsValid ||
        !confirmationIsValid;
    }
  }

  /*
   * Enquanto escreve, a mensagem atualiza-se.
   * Ao sair do campo, a validação fica definitiva.
   */
  newPassword.addEventListener(
    'input',
    () => {
      if (newPassword.value) {
        validateNewPassword();
      } else {
        setFeedback(
          requirements,
          'neutral',
          'Usa entre 8 e 72 caracteres, incluindo pelo menos uma letra e um algarismo. Podes utilizar símbolos, mas não espaços no início ou no fim.'
        );
      }

      if (confirmation.value) {
        validateConfirmation();
      }

      updateSubmitState();
    }
  );

  newPassword.addEventListener(
    'blur',
    () => {
      validateNewPassword(
        Boolean(newPassword.value)
      );

      updateSubmitState();
    }
  );

  confirmation.addEventListener(
    'input',
    () => {
      if (confirmation.value) {
        validateConfirmation();
      } else {
        setFeedback(
          matchMessage,
          'neutral',
          'Repete exatamente a nova palavra-passe.'
        );
      }

      updateSubmitState();
    }
  );

  confirmation.addEventListener(
    'blur',
    () => {
      validateConfirmation(
        Boolean(confirmation.value)
      );

      updateSubmitState();
    }
  );

  /*
   * Mostrar e ocultar as palavras-passe.
   */
  document
    .querySelectorAll(
      '.password-visibility-toggle'
    )
    .forEach(button => {
      button.addEventListener(
        'click',
        () => {
          const targetId =
            button.dataset.passwordToggle;

          const target =
            document.getElementById(
              targetId
            );

          if (!target) {
            return;
          }

          const showingPassword =
            target.type === 'text';

          target.type =
            showingPassword
              ? 'password'
              : 'text';

          button.setAttribute(
            'aria-pressed',
            String(
              !showingPassword
            )
          );

          button.setAttribute(
            'aria-label',
            showingPassword
              ? 'Mostrar a palavra-passe'
              : 'Ocultar a palavra-passe'
          );

          const openEye =
            button.querySelector(
              '.eye-open'
            );

          const closedEye =
            button.querySelector(
              '.eye-closed'
            );

          if (openEye) {
            openEye.hidden =
              !showingPassword;
          }

          if (closedEye) {
            closedEye.hidden =
              showingPassword;
          }

          target.focus();
        }
      );
    });

  form.addEventListener(
    'submit',
    async event => {
      event.preventDefault();
      event.stopImmediatePropagation();

      const passwordIsValid =
        validateNewPassword(true);

      const confirmationIsValid =
        validateConfirmation(true);

      if (
        !passwordIsValid ||
        !confirmationIsValid
      ) {
        updateSubmitState();
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent =
          'A alterar...';
      }

      if (formMessage) {
        formMessage.textContent = '';
        formMessage.classList.remove(
          'error',
          'success'
        );
      }

      try {
        await api(
          '/api/my/password',
          {
            method: 'PATCH',
            body: JSON.stringify({
              newPassword:
                newPassword.value,

              newPasswordConfirmation:
                confirmation.value
            })
          }
        );

        form.reset();

        setFeedback(
          requirements,
          'neutral',
          'Usa entre 8 e 72 caracteres, incluindo pelo menos uma letra e um algarismo. Podes utilizar símbolos, mas não espaços no início ou no fim.'
        );

        setFeedback(
          matchMessage,
          'neutral',
          'Repete exatamente a nova palavra-passe.'
        );

        if (formMessage) {
          formMessage.textContent =
            'Palavra-passe alterada com sucesso.';

          formMessage.classList.add(
            'success'
          );
        }
      } catch (error) {
        console.error(
          'Erro ao alterar a palavra-passe:',
          error
        );

        if (formMessage) {
          formMessage.textContent =
            error.message ||
            'Não foi possível alterar a palavra-passe.';

          formMessage.classList.add(
            'error'
          );
        }
      } finally {
        if (submitButton) {
          submitButton.textContent =
            'Alterar palavra-passe';
        }

        updateSubmitState();
      }
    },
    true
  );

  updateSubmitState();
}

if (
  document.readyState === 'loading'
) {
  document.addEventListener(
    'DOMContentLoaded',
    initializeCustomerPasswordForm,
    {
      once: true
    }
  );
} else {
  initializeCustomerPasswordForm();
}
/* =========================================================
   ELIMINAÇÃO DA CONTA
   ========================================================= */

function initializeCustomerAccountDeletion() {
  const openButton =
    document.querySelector(
      '#openCustomerDeleteDialog'
    );

  const dialog =
    document.querySelector(
      '#customerDeleteDialog'
    );

  const form =
    document.querySelector(
      '#customerDeleteForm'
    );

  const confirmationInput =
    document.querySelector(
      '#customerDeleteConfirmation'
    );

  const confirmButton =
    document.querySelector(
      '#confirmCustomerDelete'
    );

  const message =
    document.querySelector(
      '#customerDeleteMessage'
    );

  if (
    !openButton ||
    !dialog ||
    !form ||
    !confirmationInput ||
    !confirmButton
  ) {
    return;
  }

  function resetDeleteDialog() {
    confirmationInput.value = '';
    confirmationInput.removeAttribute(
      'aria-invalid'
    );

    confirmButton.disabled = true;
    confirmButton.textContent =
      'Eliminar definitivamente';

    if (message) {
      message.textContent = '';
      message.classList.remove(
        'error',
        'success'
      );
    }
  }

  function closeDeleteDialog() {
    if (dialog.open) {
      dialog.close();
    }

    resetDeleteDialog();
  }

  openButton.addEventListener(
    'click',
    () => {
      resetDeleteDialog();

      if (
        typeof dialog.showModal ===
        'function'
      ) {
        dialog.showModal();
      } else {
        dialog.setAttribute(
          'open',
          ''
        );
      }

      window.requestAnimationFrame(
        () => {
          confirmationInput.focus();
        }
      );
    }
  );

  document
    .querySelectorAll(
      '[data-close-customer-delete]'
    )
    .forEach(button => {
      button.addEventListener(
        'click',
        closeDeleteDialog
      );
    });

  /*
   * Fechar ao clicar no fundo exterior
   * do diálogo, mas não dentro do popup.
   */
  dialog.addEventListener(
    'click',
    event => {
      if (event.target === dialog) {
        closeDeleteDialog();
      }
    }
  );

  dialog.addEventListener(
    'cancel',
    event => {
      event.preventDefault();
      closeDeleteDialog();
    }
  );

  confirmationInput.addEventListener(
    'input',
    () => {
      const confirmed =
        confirmationInput.value ===
        'ELIMINAR';

      confirmButton.disabled =
        !confirmed;

      confirmationInput.setAttribute(
        'aria-invalid',
        String(
          confirmationInput.value.length >
            0 &&
          !confirmed
        )
      );

      if (message) {
        message.textContent = '';
        message.classList.remove(
          'error'
        );
      }
    }
  );

  form.addEventListener(
    'submit',
    async event => {
      event.preventDefault();
      event.stopImmediatePropagation();

      if (
        confirmationInput.value !==
        'ELIMINAR'
      ) {
        confirmationInput.setAttribute(
          'aria-invalid',
          'true'
        );

        if (message) {
          message.textContent =
            'Escreve ELIMINAR para confirmar.';

          message.classList.add(
            'error'
          );
        }

        confirmationInput.focus();
        return;
      }

      confirmButton.disabled = true;
      confirmButton.textContent =
        'A eliminar...';

      confirmationInput.disabled = true;

      if (message) {
        message.textContent =
          'A eliminar a conta...';

        message.classList.remove(
          'error'
        );
      }

      try {
        const response = await fetch(
          '/api/my/account',
          {
            method: 'DELETE',
            credentials: 'same-origin',
            headers: {
              Accept: 'application/json',
              'Content-Type':
                'application/json'
            },
            body: JSON.stringify({
              confirmation: 'ELIMINAR'
            })
          }
        );

        let result = {};

        try {
          result =
            await response.json();
        } catch {
          result = {};
        }

        if (
          !response.ok ||
          result.success === false
        ) {
          throw new Error(
            result.error ||
            'Não foi possível eliminar a conta.'
          );
        }

        /*
         * Tenta também terminar qualquer sessão
         * que ainda permaneça ativa.
         */
        try {
          await fetch(
            '/api/auth/logout',
            {
              method: 'POST',
              credentials: 'same-origin',
              headers: {
                Accept:
                  'application/json'
              }
            }
          );
        } catch (logoutError) {
          console.warn(
            'A conta foi eliminada, mas o encerramento adicional da sessão não respondeu:',
            logoutError
          );
        }

        /*
         * Remove o endereço privado do histórico.
         */
        history.replaceState(
          null,
          '',
          '/?conta=eliminada'
        );

        showDeletedAccountScreen();
      } catch (error) {
        console.error(
          'Erro ao eliminar a conta:',
          error
        );

        confirmationInput.disabled =
          false;

        confirmButton.disabled =
          confirmationInput.value !==
          'ELIMINAR';

        confirmButton.textContent =
          'Eliminar definitivamente';

        if (message) {
          message.textContent =
            error.message ||
            'Não foi possível eliminar a conta.';

          message.classList.add(
            'error'
          );
        }
      }
    },
    true
  );
}

function showDeletedAccountScreen() {
  document.body.className =
    'account-deleted-page';

  document.body.innerHTML = `
    <main class="account-deleted-screen">
      <section class="account-deleted-card">
        <div
          class="account-deleted-icon"
          aria-hidden="true"
        >
          ✓
        </div>

        <p class="eyebrow">
          Dos Lilinhos
        </p>

        <h1>
          Conta eliminada
        </h1>

        <p>
          A conta foi eliminada e a sessão foi terminada.
          Já não é possível aceder aos dados associados
          através desta conta.
        </p>

        <a
          class="button solid account-deleted-home"
          href="/"
        >
          Voltar à página inicial
        </a>
      </section>
    </main>
  `;

  document.title =
    'Conta eliminada | Dos Lilinhos';
}

function checkDeletedAccountState() {
  const parameters =
    new URLSearchParams(
      window.location.search
    );

  if (
    parameters.get('conta') ===
    'eliminada'
  ) {
    showDeletedAccountScreen();
    return true;
  }

  return false;
}

if (!checkDeletedAccountState()) {
  if (
    document.readyState ===
    'loading'
  ) {
    document.addEventListener(
      'DOMContentLoaded',
      initializeCustomerAccountDeletion,
      {
        once: true
      }
    );
  } else {
    initializeCustomerAccountDeletion();
  }
}
/* =========================================================
   LIGAÇÕES INTERNAS DA ÁREA DE CLIENTE
   ========================================================= */

function initializeCustomerInternalLinks() {
  const customerPage =
    document.querySelector(
      '.customer-page'
    );

  if (!customerPage) {
    return;
  }

  document.addEventListener(
    'click',
    event => {
      const link =
        event.target.closest(
          '[data-customer-menu-view]'
        );

      if (!link) {
        return;
      }

      const viewName =
        link.dataset.customerMenuView;

      const button =
        document.querySelector(
          `.customer-nav-button[data-view="${viewName}"]`
        );

      const panel =
        document.querySelector(
          `#view-${viewName}`
        );

      if (!button || !panel) {
        return;
      }

      event.preventDefault();

      /*
       * Usa o botão lateral, porque já tem
       * a navegação da Área de Cliente associada.
       */
      button.click();

      const avatarMenu =
        document.querySelector(
          '#avatarMenu'
        );

      if (avatarMenu) {
        avatarMenu.classList.remove(
          'open'
        );
      }

      const avatarButton =
        document.querySelector(
          '#avatarButton'
        );

      avatarButton?.setAttribute(
        'aria-expanded',
        'false'
      );

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  );
}

if (
  document.readyState === 'loading'
) {
  document.addEventListener(
    'DOMContentLoaded',
    initializeCustomerInternalLinks,
    {
      once: true
    }
  );
} else {
  initializeCustomerInternalLinks();
}
/* =========================================================
   GARANTIR ESTADO DE AUTENTICAÇÃO EM TODAS AS PÁGINAS
   ========================================================= */

document.addEventListener(
  'DOMContentLoaded',
  async () => {

    try {

      const response =
        await fetch(
          '/api/auth/me',
          {
            credentials:
              'same-origin'
          }
        );

      const data =
        await response.json();

      if (
        data.authenticated &&
        data.customer
      ) {

        document.body.classList.add(
          'authenticated'
        );

        const menuName =
          document.querySelector(
            '#menuName'
          );

        const menuEmail =
          document.querySelector(
            '#menuEmail'
          );

        if (menuName) {
          menuName.textContent =
            data.customer.username ||
            data.customer.name;
        }

        if (menuEmail) {
          menuEmail.textContent =
            data.customer.email;
        }
      }

    } catch (error) {

      console.error(
        'Erro ao validar sessão:',
        error
      );

    }

  }
);
/* ==========================================
   CATÁLOGO COMERCIAL DOS LILINHOS
   ========================================== */

async function initializeProductsCatalog() {
  const basePriceElement =
    document.querySelector('#eggBasePrice');

  const plansContainer =
    document.querySelector('#eggPlanOptions');

  const summaryElement =
    document.querySelector('#eggPlanSummary');

  if (
    !basePriceElement ||
    !plansContainer ||
    !summaryElement
  ) {
    return;
  }

  const euro = cents =>
    new Intl.NumberFormat('pt-PT', {
      style: 'currency',
      currency: 'EUR'
    }).format(cents / 100);

  try {
    const response =
      await fetch('/api/catalog');

    if (!response.ok) {
      throw new Error(
        'Catálogo temporariamente indisponível.'
      );
    }

    const catalog =
      await response.json();

    const products =
      catalog.products || [];

    const plans =
      catalog.plans || [];

    const eggs =
      products.find(
        product =>
          product.code === 'OVOS-6'
      );

    if (!eggs) {
      throw new Error(
        'Produto de ovos não encontrado.'
      );
    }

    const basePrice =
      Number(eggs.price_cents);

    basePriceElement.textContent =
      euro(basePrice);

    const activePlans =
      plans.filter(
        plan =>
          Number(plan.active) === 1
      );

    plansContainer.innerHTML = '';

    activePlans.forEach(plan => {
      const button =
        document.createElement('button');

      button.type = 'button';
      button.className =
        'farm-plan-option';

      const discount =
        Number(plan.discount_percent);

      const weeks =
        Number(plan.duration_weeks);

      const price =
        Math.round(
          basePrice *
          (1 - discount / 100)
        );

      button.textContent =
        `${plan.name} · ${euro(price)}/entrega`;

      button.addEventListener(
        'click',
        () => {
          plansContainer
            .querySelectorAll('button')
            .forEach(item => {
              item.classList.remove(
                'selected'
              );
            });

          button.classList.add(
            'selected'
          );

          const deliveries =
            weeks > 0 ? weeks : 1;

          summaryElement.textContent =
            `${euro(price)} por entrega · ` +
            `${deliveries} entregas · ` +
            `Total ${euro(price * deliveries)}`;
        }
      );

      plansContainer.appendChild(
        button
      );
    });

    plansContainer
      .querySelector('button')
      ?.click();

  } catch (error) {
    console.error(error);

    basePriceElement.textContent =
      'Preço a consultar';

    plansContainer.textContent =
      'Modalidades temporariamente indisponíveis.';
  }
}

initializeProductsCatalog();
/* =========================================================
   DOS LILINHOS
   DISPONIBILIDADE AUTOMÁTICA DOS OVOS
   ========================================================= */

async function updateEggAvailability() {
  const product =
    document.querySelector('#ovos');

  if (!product) return;

  const status =
    product.querySelector('.farm-product-status');

  const button =
    product.querySelector('.farm-product-button');

  const note =
    product.querySelector('.farm-product-note');

  if (!status || !button || !note) return;

  // Por segurança, bloquear enquanto carrega.
  button.disabled = true;
  button.textContent = 'A verificar disponibilidade...';

  try {
    const response = await fetch(
      '/api/production/availability',
      { cache: 'no-store' }
    );

    if (!response.ok) {
      throw new Error('Disponibilidade indisponível.');
    }

    const result = await response.json();

    if (!result.success || !result.eggs) {
      throw new Error('Resposta inválida.');
    }

    const eggs = result.eggs;

    if (!eggs.syncValid) {
      status.textContent =
        'Disponibilidade por confirmar';

      button.textContent =
        'Temporariamente indisponível';

      note.textContent =
        'Aguardamos atualização da produção.';

      return;
    }

    if (eggs.reservationEnabled) {
      status.textContent =
        'Ovos disponíveis para reserva';

      button.textContent =
        'Reserva temporariamente suspensa';

      note.textContent =
        `${eggs.availableBoxes} caixa(s) de 6 ovos ` +
        'identificadas. A aguardar validação comercial.';

      // Mantém bloqueado até existir
      // validação de stock no backend.
      button.disabled = true;

    } else {
      status.textContent =
        'Temporariamente indisponível';

      button.textContent =
        'Temporariamente indisponível';

      note.textContent =
        'Ainda não existem caixas de 6 ovos disponíveis.';
    }

  } catch (error) {
    console.error(error);

    status.textContent =
      'Disponibilidade por confirmar';

    button.textContent =
      'Temporariamente indisponível';

    note.textContent =
      'Não foi possível confirmar o stock.';
  }
}

updateEggAvailability();
