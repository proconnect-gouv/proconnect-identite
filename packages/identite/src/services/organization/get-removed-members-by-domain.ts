//

import { getEmailDomain } from "@proconnect-gouv/proconnect.core/services/email";

//

export function getRemovedMembersByDomain<Member extends { email: string }>({
  domain,
  members,
}: {
  domain: string;
  members: ReadonlyArray<Member>;
}) {
  return members.filter(({ email }) => getEmailDomain(email) === domain);
}
