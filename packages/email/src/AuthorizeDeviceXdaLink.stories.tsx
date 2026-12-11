//

import type { ComponentAnnotations, Renderer } from "@storybook/csf";
import AuthorizeDeviceXdaLink, { type Props } from "./AuthorizeDeviceXdaLink.js";

//

export default {
  title: "Authorize Device Xda Link",
  render: AuthorizeDeviceXdaLink,
  args: {
    xda_link: "https://proconnect.gouv.fr/xda",
  } as Props,
} as ComponentAnnotations<Renderer, Props>;
