//

import { Layout } from "./_layout.js";
import { Button, Link, Text } from "./components/index.js";

//

export default function VerifiedDeviceLink(props: Props) {
  const { xda_link } = props;
  return (
    <Layout
      footer={
        <>
          Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer
          ce message.
        </>
      }
    >
      <Text>
        Bonjour,
        <br />
        <br />
        Vous souhaitez vous connecter à ProConnect sur un nouvel appareil hors
        RIE (Réseau Interministériel d’Etat) ou smartphone Néo.
        <br />
        <br />
        Pour vérifier votre nouvel appareil, cliquez sur ce lien depuis votre
        poste sécurisé (RIE ou Néo).
        <br />
        <br />
      </Text>
      <Button href={xda_link}>Vérifier le nouvel appareil</Button>
      <Text>
        <br />
        Vous pouvez aussi taper cette URL dans la barre d’adresse de votre
        navigateur habituel : <Link href={xda_link}>{xda_link}</Link>
      </Text>
    </Layout>
  );
}

//

export type Props = {
  xda_link: string;
};
