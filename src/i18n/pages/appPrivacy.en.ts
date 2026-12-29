import type { AppPrivacyPage } from '../legal';

// Privacy policy of the Expenses Tracker app. Keep the same structure in both languages.
// It describes what the app does: change it here when the app's data handling changes.
const appPrivacy: AppPrivacyPage = {
  "home": "Home",
  "app": "Expenses Tracker",
  "privacyPolicy": "Privacy policy",
  "heading": "Expenses Tracker privacy policy",
  "lead": "In short: the app has no server of its own. What you record goes to a Google Sheet in your own Google Drive and stays on your phone. We do not receive it, sell it or use it for advertising.",
  "onThisPage": "On this page",
  "updated": "Last updated: 29 December 2026",
  "sections": [
    {
      "id": "a1",
      "title": "Who we are",
      "blocks": [
        {
          "kind": "p",
          "text": "This policy covers the Expenses Tracker app for Android and iOS, published by LCT for digital solutions, Cairo, Egypt (“we”)."
        }
      ]
    },
    {
      "id": "a2",
      "title": "Google user data",
      "blocks": [
        {
          "kind": "p",
          "text": "Signing in with Google is optional; you can use the app on your device without connecting an account. When you sign in with Google to sync and back up with your own Google Sheet, the app uses:"
        },
        {
          "kind": "ol",
          "items": [
            {
              "label": "Your name and email address:",
              "text": "to show which account is signed in and to remember which sheet belongs to it. They stay on your phone."
            },
            {
              "label": "Permission to your Google Sheets:",
              "text": "to make your expenses sheet, or open the one you choose from your Google Drive, and to read and update that sheet. Google’s permission covers only the files the app made and the ones you chose for it, not the rest of your Drive."
            }
          ]
        },
        {
          "kind": "p",
          "text": "The app’s use and transfer of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements. We do not transfer this information to others, use it for advertising, let people read it, or use it to train AI models."
        }
      ]
    },
    {
      "id": "a3",
      "title": "What you record",
      "blocks": [
        {
          "kind": "p",
          "text": "Expenses, income, transfers, refunds, accounts and balances, budgets, monthly bills, debts, instalments, assets, and optional daily net worth history snapshots are saved in your Google Sheet when connected. Your phone keeps a copy so the app opens quickly, and keeps new entries locally until they reach the sheet (or on your device only if you do not sign in)."
        },
        {
          "kind": "p",
          "text": "The “Ask my data” feature runs 100% on your device using the data already loaded in the app. Your questions and financial data are never sent to any server or AI service."
        }
      ]
    },
    {
      "id": "a4",
      "title": "Text messages (SMS) on Android, only if you allow it",
      "blocks": [
        {
          "kind": "ol",
          "items": [
            {
              "text": "The app works without this permission. You can take it back at any time in your phone’s settings."
            },
            {
              "text": "It looks for messages about money from banks, wallets and other companies. It ignores messages sent from people’s phone numbers."
            },
            {
              "text": "It reads such messages as they arrive, also when the app is closed. To recognise a monthly subscription, it also looks at bank messages from about the last two and a half months."
            },
            {
              "text": "From a message it takes the amount, the shop or person named, the date, the kind of transaction and which of your accounts it belongs to. These are saved on your phone, and in your Google Sheet when the transaction is recorded."
            },
            {
              "text": "The text of the message is never saved and never leaves your phone. One-time codes, full card or account numbers, and the balance in the message are not saved."
            },
            {
              "text": "If you type your name in the message settings, it stays on your phone. It is used to recognise transfers between your own accounts."
            }
          ]
        }
      ]
    },
    {
      "id": "a5",
      "title": "Bank and wallet app notifications on Android, only if you allow it",
      "blocks": [
        {
          "kind": "ol",
          "items": [
            {
              "text": "Notification access is optional (opt-in). The app works without it, and you can turn it off at any time in the app or in your phone’s settings."
            },
            {
              "text": "The app reads payment notifications only from apps you explicitly enable in its allowlist. It never reads chat or messaging apps, system UI, or Expenses Tracker’s own notifications, and it does not list all installed apps on your phone."
            },
            {
              "text": "One-time codes (OTPs) are dropped on your device before processing. Raw notification text is never saved or uploaded; only extracted transaction details (amount, merchant or sender, date, type, and account) are kept locally and written to your Google Sheet when recorded."
            }
          ]
        }
      ]
    },
    {
      "id": "a6",
      "title": "Apple Shortcuts on iOS, only if you set them up",
      "blocks": [
        {
          "kind": "ol",
          "items": [
            {
              "text": "On iOS, the app cannot read SMS messages or other apps’ notifications. If you set up Wallet (Apple Pay) or Message automations in Apple’s Shortcuts app, the shortcut passes the payment details directly to Expenses Tracker on your iPhone."
            },
            {
              "text": "Pending items stay in the app’s private App Group storage on your iPhone until you review them. One-time codes are ignored, and raw message text is never saved or uploaded."
            }
          ]
        }
      ]
    },
    {
      "id": "a7",
      "title": "Voice entry (microphone and speech recognition), only when you tap the microphone",
      "blocks": [
        {
          "kind": "ol",
          "items": [
            {
              "text": "Microphone and speech recognition permissions are requested only when you tap the microphone button to speak an entry. The app works without them."
            },
            {
              "text": "The app prefers on-device speech recognition when your phone supports it. If an offline language pack is not installed, your phone’s Android or Apple speech service may process the audio under Google’s or Apple’s privacy policy."
            },
            {
              "text": "We do not record, store, or send your voice audio or transcripts to our servers. Every recognized entry is shown on screen for you to review before saving."
            }
          ]
        }
      ]
    },
    {
      "id": "a8",
      "title": "Notifications",
      "blocks": [
        {
          "kind": "p",
          "text": "Questions about transactions and the daily summary are made on your phone. We do not send them from a server."
        }
      ]
    },
    {
      "id": "a9",
      "title": "Other services",
      "blocks": [
        {
          "kind": "ol",
          "items": [
            {
              "label": "Google:",
              "text": "sign-in, Google Sheets and Google Drive, under [Google’s privacy policy](https://policies.google.com/privacy). Google Play or the Apple App Store may give us general statistics and crash reports, depending on your device’s settings."
            },
            {
              "label": "xaus.com:",
              "text": "when you own gold and keep daily auto-refresh enabled (you can turn this off in the app), or when you tap to refresh, the app requests the daily world 24K gold spot price at most once per day. The request carries nothing about you or your money, but like any website it can see your internet address."
            }
          ]
        },
        {
          "kind": "p",
          "text": "The app has no advertising and no analytics or tracking tools."
        }
      ]
    },
    {
      "id": "a10",
      "title": "Storage and security",
      "blocks": [
        {
          "kind": "p",
          "text": "Data travels to Google over an encrypted connection. On the phone, it is kept in the app’s private storage. If your phone’s system backup (Android or iCloud backup) is on, a copy of the app’s data may be included in the backup in your own account."
        }
      ]
    },
    {
      "id": "a11",
      "title": "Keeping and deleting your data",
      "blocks": [
        {
          "kind": "p",
          "text": "We hold no copy of your data, so you control how long it is kept."
        },
        {
          "kind": "ol",
          "items": [
            {
              "label": "On the phone:",
              "text": "open Settings in the app and choose “Delete my data”. This deletes everything the app keeps on the phone (including local preferences and any pending iOS Shortcuts queue), takes back its access to your Google account, and stops Android bank message reading and notification capture. Without opening the app: uninstall it, or clear its data in the phone’s settings. Signing out removes the phone’s copy of the sheet, but not bank messages waiting for an answer, entries not sent yet, or what the app has learned about shops."
            },
            {
              "label": "In Google Drive:",
              "text": "delete the expenses sheet from your Drive, then empty the Drive bin."
            },
            {
              "label": "Access to your Google account:",
              "text": "remove Expenses Tracker at [myaccount.google.com/connections](https://myaccount.google.com/connections)."
            }
          ]
        },
        {
          "kind": "p",
          "text": "The app does not create an account with us. For help, write to info@lct-eg.com. If you email us, we use your message only to answer you."
        }
      ]
    },
    {
      "id": "a12",
      "title": "Children",
      "blocks": [
        {
          "kind": "p",
          "text": "The app is not aimed at children."
        }
      ]
    },
    {
      "id": "a13",
      "title": "Changes and contact",
      "blocks": [
        {
          "kind": "p",
          "text": "If this policy changes, the new version is published here with a new date. Questions and requests: info@lct-eg.com, LCT for digital solutions, 4 El Obour Buildings, Office B1, 7th Floor, Apt. 5, Salah Salem, Heliopolis, Cairo, Egypt."
        }
      ]
    }
  ]
};

export default appPrivacy;
