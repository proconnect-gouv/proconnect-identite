import {
  certificationDirigeantCertified,
  certificationDirigeantCloseMatched,
  certificationDirigeantNotCovered,
  certificationDirigeantNotMatched,
} from "./certification";
import { franceconnectConnected } from "./franceconnect";
import {
  moderationCancelled,
  moderationOpened,
  moderationReopened,
} from "./moderation";
import { officialContactCodeSent } from "./official-contact";
import {
  userCreated,
  userEmailVerified,
  userInfoChanged,
  userPasswordChanged,
} from "./profile";
import {
  userAccountRecovered,
  userForce2faDisabled,
  userForce2faEnabled,
  userPasskeyAdded,
  userPasskeyRemoved,
  userRecoveryWordsRegenerated,
  userTotpAdded,
  userTotpRemoved,
} from "./second-factor";

export const identiteProcedures = {
  certification_dirigeant: {
    certified: certificationDirigeantCertified,
    close_matched: certificationDirigeantCloseMatched,
    not_covered: certificationDirigeantNotCovered,
    not_matched: certificationDirigeantNotMatched,
  },
  franceconnect: { connected: franceconnectConnected },
  moderation: {
    cancelled: moderationCancelled,
    opened: moderationOpened,
    reopened: moderationReopened,
  },
  official_contact: { code_sent: officialContactCodeSent },
  user: {
    account_recovered: userAccountRecovered,
    created: userCreated,
    email_verified: userEmailVerified,
    force_2fa_disabled: userForce2faDisabled,
    force_2fa_enabled: userForce2faEnabled,
    info_changed: userInfoChanged,
    passkey_added: userPasskeyAdded,
    passkey_removed: userPasskeyRemoved,
    password_changed: userPasswordChanged,
    recovery_words_regenerated: userRecoveryWordsRegenerated,
    totp_added: userTotpAdded,
    totp_removed: userTotpRemoved,
  },
};
