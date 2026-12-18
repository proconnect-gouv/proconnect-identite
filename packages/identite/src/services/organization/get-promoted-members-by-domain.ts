//

import { SuperWeakLinkEnum, UnverifiedLinkEnum } from "#src/types";
import { getEmailDomain } from "@proconnect-gouv/proconnect.core/services/email";

//

export function getPromotedMembersByDomain<
  Member extends { email: string; verification_type: string },
>({ domain, members }: { domain: string; members: ReadonlyArray<Member> }) {
  return members.filter(
    ({ email, verification_type }) =>
      getEmailDomain(email) === domain &&
      (UnverifiedLinkEnum.safeParse(verification_type).success ||
        SuperWeakLinkEnum.safeParse(verification_type).success),
  );
}
