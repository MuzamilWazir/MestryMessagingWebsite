import {
  Html,
  Head,
  Font,
  Preview,
  Heading,
  Row,
  Section,
  Text,
  Button,
} from "@react-email/components";

interface VerificationEmailProps {
  username: string;
  otp: string;
}

export default function VerificationEmail({ username, otp }: VerificationEmailProps) {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        <title>Verification Code</title>
        <Font fontFamily="Roboto" fallbackFontFamily="Arial" fontWeight="400" />
        <Preview>Your verification code</Preview>
      </Head>
      <Section>
        <Row>
          <Heading>Your verification code</Heading>
        </Row>
        <Row>
          <Text>Hello {username},</Text>
        </Row>
        <Row>
          <Text>Your verification code is: {otp}</Text>
        </Row>
      </Section>
    </Html>
  );
}
