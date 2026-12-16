//

import { Layout } from "./_layout.js";
import { Button, Link, Text } from "./components/index.js";

//

export default function AuthorizeDeviceXdaLink(props: Props) {
  const { xda_link } = props;
  return (
    <Layout>
      <Text>
        Bonjour,
        <br />
        <br />
        Vous souhaitez vous connecter à ProConnect sur un nouvel appareil non
        sécurisé.
        <br />
        <br />
        Pour autoriser la connexion sur le nouvel appareil, cliquez sur ce lien
        depuis votre poste sécurisé RIE (Réseau Interministériel de l'État).
        <br />
        <br />
      </Text>
      <Button href={xda_link}>
        Autoriser la connexion sur le nouvel appareil
      </Button>
      <Text>
        <br />
        Vous pouvez aussi taper cette URL dans la barre d’adresse de votre
        navigateur habituel : <Link href={xda_link}>{xda_link}</Link>
        <br />
        <br />
        Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer ce
        message.
      </Text>
    </Layout>
  );
}

//

export type Props = {
  xda_link: string;
};
