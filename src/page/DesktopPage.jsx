import React from "react";
import WheelOfFortune from "./WheelOfFortune";

export default function DesktopPage() {
  return (
    <div className="main-container">
      <div className="header-int">
        <div className="left-side">
          <div className="logo">
            <span className="name-hiro">Hiro</span>
            <span className="name-vpn">vpn</span>
          </div>
          <div className="button-container">
            <span className="name-faq">FAQ</span>
          </div>
          <div className="button-container-1">
            <span className="name-tariffs">Тарифы</span>
          </div>
        </div>
        <div className="button-container-2">
          <span className="name-download">Скачать</span>
        </div>
        <div className="right-side">
          <div className="button-container-3">
            <span className="name-blog">Блог</span>
          </div>
          <div className="button-container-4">
            <span className="name-account">Аккаунт</span>
          </div>
          <div className="language-select">
            <div className="button-container-5">
              <span className="name-ru">РУ</span>
              <div className="arrow-icons" />
            </div>
            <div className="language-container">
              <div className="language-list">
                <div className="select-cards">
                  <div className="language-container-6">
                    <div className="language-england" />
                    <span className="name-english">English</span>
                  </div>
                </div>
                <div className="select-cards-7">
                  <div className="language-container-8">
                    <div className="language-russia" />
                    <span className="name-russian">Русский</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-container">
        <div className="block-container">
          <span className="name-account-9">Аккаунт</span>
          <div className="header-container">
            <span className="name-quests">Квесты</span>
            <div className="ico-button">
              <div className="close-icons" />
            </div>
          </div>
          <div className="list-container">
            <div className="list-container-a">
              <div className="gift-container wheel-shell">
                <WheelOfFortune variant="desktop" />
              </div>
              <div className="share">
                <div className="body">
                  <div className="head">
                    <div className="btn-button-2e">
                      <span className="button">Доступен</span>
                    </div>
                    <span className="span-2f">Расскажи о Hiro</span>
                  </div>
                  <span className="span-30">
                    Просто напиши пост/статью о нас в крупном канале или на
                    своей странице в соцсетях со ссылкой на нас.
                    <br />
                    Пришли ссылку на пост/статью — и мы начислим тебе от 15 до
                    90 дней VPN бесплатно! Чем больше охват, тем длиннее
                    подарок!
                  </span>
                </div>
                <div className="btn-button-31">
                  <span className="button-32">Отправить ссылки</span>
                </div>
              </div>
            </div>
            <div className="list">
              <div className="share-33">
                <div className="body-34">
                  <div className="head-35">
                    <div className="btn-button-36">
                      <span className="button-37">Доступен</span>
                    </div>
                    <span className="span-38">оставь отзыв</span>
                  </div>
                  <span className="span-39">
                    Поделитесь своим мнением о HiroVPNи получите 3 дня VPN
                    бесплатно!
                  </span>
                </div>
                <div className="btn-button-3a">
                  <span className="button-3b">Оставить отзыв</span>
                </div>
              </div>
              <div className="share-3c">
                <div className="body-3d">
                  <div className="head-3e">
                    <div className="btn-button-3f">
                      <span className="button-40">Доступен</span>
                    </div>
                    <span className="span-41">Оцени нас в Google Картах</span>
                  </div>
                  <span className="span-42">
                    Поделись впечатлением и получи 1 день VPNв подарок!
                  </span>
                </div>
                <div className="btn-button-43">
                  <span className="button-44">оценить</span>
                </div>
              </div>
              <div className="share-45">
                <div className="body-46">
                  <div className="head-47">
                    <div className="btn-button-48">
                      <span className="button-49">Доступен</span>
                    </div>
                    <span className="span-4a">Поделиться с Друзьями</span>
                  </div>
                  <span className="span-4b">
                    Пригласите друга в HiroVPN и получите 1 день VPN бесплатно!
                  </span>
                </div>
                <div className="btn-button-4c">
                  <span className="button-4d">поделиться</span>
                  <div className="icons-share" />
                </div>
              </div>
              <div className="share-4e">
                <div className="body-4f">
                  <div className="head-50">
                    <div className="btn-button-51">
                      <span className="span-button">Доступен</span>
                    </div>
                    <span className="span-oceni-nas-v-yandeks-kartah">
                      Оцени нас в ЯНДЕКС Картах
                    </span>
                  </div>
                  <span className="span-podelis-vpechatleniem">
                    Поделись впечатлением и получи 1 день VPNв подарок!
                  </span>
                </div>
                <div className="btn-button-52">
                  <span className="span-ozenit">оценить</span>
                </div>
              </div>
              <div className="share-53">
                <div className="body-54">
                  <div className="head-55">
                    <div className="btn-button-56">
                      <span className="span-button-57">Доступен</span>
                    </div>
                    <span className="span-podderzhite-nas-laikami">
                      Поддержите нас лайками
                    </span>
                  </div>
                  <span className="span-postavte-laiki-kommentariyam">
                    Поставьте лайки 5 комментариям, с которыми вы согласны, и мы
                    подарим вам 2 дня VPN бесплатно!
                  </span>
                </div>
                <div className="btn-button-58">
                  <span className="span-podderzhat">поддержать</span>
                  <div className="icons-google-play" />
                </div>
              </div>
              <div className="share-59">
                <div className="body-5a">
                  <div className="head-5b">
                    <div className="btn-button-5c">
                      <span className="span-button-5d">Доступен</span>
                    </div>
                    <span className="span-podpisatsya-na-tg-kanal">
                      Подписаться на TG-канал{" "}
                    </span>
                  </div>
                  <span className="span-podpishites-na-kanal-hirovpn">
                    Подпишитесь на канал HIroVPN - получайте новости и апдейты
                    самыми первыми, а так же 1 день VPN бесплатно!
                  </span>
                </div>
                <div className="btn-button-5e">
                  <span className="span-podpisatsya">подписаться</span>
                  <div className="icons-telegram" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="int-footer">
          <div className="list-5f">
            <div className="links-page">
              <div className="logo-60">
                <span className="span-hiro">Hiro</span>
                <span className="span-vpn">vpn</span>
              </div>
              <div className="links">
                <div className="btn-button-61">
                  <span className="span-faq">FAQ</span>
                </div>
                <div className="btn-button-62">
                  <span className="span-tarify">Тарифы</span>
                </div>
                <div className="btn-button-63">
                  <span className="span-blog">Блог</span>
                </div>
                <div className="btn-button-64">
                  <span className="span-routery">Роутеры</span>
                </div>
                <div className="btn-button-65">
                  <span className="span-partneryam">Партнёрам</span>
                </div>
                <div className="btn-button-66">
                  <span className="span-akkaunt">Аккаунт</span>
                </div>
              </div>
            </div>
            <div className="links-download">
              <span className="span-skachat">Скачать</span>
              <div className="download">
                <div className="btn-button-67">
                  <div className="app-store" />
                  <span className="ios-button">IOS</span>
                </div>
                <div className="btn-button-68">
                  <div className="google-play" />
                  <span className="android-button">Android</span>
                </div>
                <div className="btn-button-69">
                  <div className="android-tv" />
                  <span className="android-tv-button">Android TV</span>
                </div>
                <div className="btn-button-6a">
                  <div className="windows" />
                  <span className="windows-button">Windows</span>
                </div>
                <div className="btn-button-6b">
                  <div className="mac-os" />
                  <span className="mac-os-button">Mac Os</span>
                </div>
                <div className="btn-button-6c">
                  <div className="linux" />
                  <span className="linux-button">Linux</span>
                </div>
              </div>
            </div>
            <div className="payments-links">
              <span className="payments-button">Способы оплаты</span>
              <div className="download-6d">
                <div className="btn-button-6e">
                  <div className="sbp" />
                  <span className="sbp-button">СБП</span>
                </div>
                <div className="btn-button-6f">
                  <div className="sberpay" />
                  <span className="sberpay-button">Sberpay</span>
                </div>
                <div className="btn-button-70">
                  <div className="tpay" />
                  <span className="tinkoff-pay-button">Tinkoff Pay</span>
                </div>
                <div className="btn-button-71">
                  <div className="credit-card-outline" />
                  <span className="bank-card-button">Банковская карта</span>
                </div>
                <div className="btn-button-72">
                  <div className="tether" />
                  <span className="cryptocurrency-button">Криптовалюта</span>
                </div>
              </div>
            </div>
            <div className="support">
              <span className="support-button">поддержка 24/7</span>
              <div className="btn-button-73">
                <span className="telegram">Telegram</span>
                <div className="telegram-button" />
              </div>
              <div className="documents">
                <div className="documents-button">
                  <span className="public-offer-button">Публичная оферта</span>
                </div>
                <div className="btn-button-74">
                  <span className="user-agreement-button">
                    Пользовательское соглашение
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="trademark">
            <span className="copyright-text">
              © 2025 Wolle Development Limited. Все права защищены.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
