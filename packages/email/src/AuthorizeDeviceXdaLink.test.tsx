//

import { describe, it } from "node:test";
import { format } from "prettier";
import AuthorizeDeviceXdaLink, { type Props } from "./AuthorizeDeviceXdaLink.js";
import storyConfig from "./AuthorizeDeviceXdaLink.stories.js";
import "./test-utils.js";

//

describe("AuthorizeDeviceXdaLink", () => {
  it("should render", async (t) => {
    const props = storyConfig.args as Props;
    const rendered = (<AuthorizeDeviceXdaLink {...props} />).toString();
    const formatted = await format(rendered, { parser: "html" });
    t.assert.snapshot(formatted);
  });
});
