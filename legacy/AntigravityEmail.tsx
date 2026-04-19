import * as React from 'react';
import {
  Html,
  Head,
  Preview,
  Tailwind,
  Body,
  Container,
  Section,
  Row,
  Column,
  Text,
  Link,
  Img,
  Hr
} from '@react-email/components';

// Define the shape of our dynamic data
interface AntigravityEmailProps {
  notificationType: 'contract_deployment' | 'github_sync';
  userName: string;
  // Contract Props
  contractAddress?: string;
  network?: string;
  timestamp?: string;
  // GitHub Props
  repoName?: string;
  branch?: string;
  commitHash?: string;
}

export const AntigravityEmail = ({
  notificationType = 'contract_deployment',
  userName = 'Developer',
  contractAddress = '0x7a58c0...4f91',
  network = 'Ethereum Mainnet',
  timestamp = new Date().toUTCString(),
  repoName = 'antigravity-core',
  branch = 'main',
  commitHash = 'a1b2c3d'
}: AntigravityEmailProps) => {

  const isContract = notificationType === 'contract_deployment';

  return (
    <Html>
      <Head />
      <Preview>
        {isContract 
          ? `Successful Deployment on ${network}` 
          : `Repository Sync: ${repoName}`}
      </Preview>
      <Tailwind config={{
        theme: {
          extend: {
            colors: {
              brand: '#090A0F',
              card: '#11131C',
              border: '#1F2437',
              textMain: '#F8FAFC',
              textMuted: '#94A3B8',
              accentBlue: '#38BDF8',
              accentGreen: '#10B981',
            }
          }
        }
      }}>
        <Body className="bg-brand my-auto mx-auto font-sans">
          <Container className="border border-solid border-border rounded-xl my-[40px] mx-auto p-[20px] max-w-[600px] bg-card">
            
            {/* Header */}
            <Section className="mt-[20px] text-center">
              {/* Replace URL with your hosted logo */}
              <Img 
                src="https://via.placeholder.com/48x48/38BDF8/FFFFFF?text=AG" 
                width="48" 
                height="48" 
                alt="Antigravity Logo" 
                className="my-0 mx-auto rounded-lg" 
              />
              <Text className="text-textMain text-[18px] font-bold tracking-[0.1em] uppercase mt-[16px] mb-0">
                Antigravity
              </Text>
            </Section>

            <Hr className="border border-solid border-border my-[24px] mx-0 w-full" />

            {/* Smart Contract Block */}
            {isContract && (
              <Section>
                <Text className="text-accentGreen text-center font-bold text-[24px] mb-[8px]">
                  ✓ Deployment Successful
                </Text>
                <Text className="text-textMuted text-[15px] leading-[24px] text-center px-[20px] mb-[32px]">
                  Hello <span className="text-textMain font-semibold">{userName}</span>, your smart contract has been successfully deployed and verified.
                </Text>

                <Section className="bg-[#181B27] border border-solid border-border rounded-lg p-[16px]">
                   <Text className="text-textMuted text-[12px] uppercase tracking-wider font-bold mb-[4px] mt-0">
                     Contract Address
                   </Text>
                   <Text className="text-accentBlue text-[14px] font-mono break-all mt-0 mb-[16px]">
                     {contractAddress}
                   </Text>

                   <Row>
                     <Column>
                       <Text className="text-textMuted text-[12px] uppercase tracking-wider font-bold mb-[4px] mt-0">
                         Network
                       </Text>
                       <Text className="text-textMain text-[14px] mt-0 mb-0">
                         <span className="text-accentBlue mr-2">●</span>{network}
                       </Text>
                     </Column>
                     <Column>
                       <Text className="text-textMuted text-[12px] uppercase tracking-wider font-bold mb-[4px] mt-0 align-right">
                         Timestamp (UTC)
                       </Text>
                       <Text className="text-textMain text-[14px] font-mono mt-0 mb-0 align-right">
                         {timestamp}
                       </Text>
                     </Column>
                   </Row>
                </Section>
              </Section>
            )}

            {/* GitHub Sync Block */}
            {!isContract && (
              <Section>
                <Text className="text-textMain text-center font-bold text-[24px] mb-[8px]">
                  <span className="text-textMuted text-[20px] mr-2">&lt;/&gt;</span>
                  Repository Synced
                </Text>
                <Text className="text-textMuted text-[15px] leading-[24px] text-center px-[20px] mb-[32px]">
                  Hello <span className="text-textMain font-semibold">{userName}</span>, a new sync event has completed successfully.
                </Text>

                <Section className="bg-[#181B27] border border-solid border-border rounded-lg p-[16px]">
                   <Text className="text-textMuted text-[12px] uppercase tracking-wider font-bold mb-[4px] mt-0">
                     Target Repository
                   </Text>
                   <Text className="text-accentBlue text-[14px] font-mono mt-0 mb-[16px]">
                     {repoName}
                   </Text>

                   <Row>
                     <Column>
                       <Text className="text-textMuted text-[12px] uppercase tracking-wider font-bold mb-[4px] mt-0">
                         Branch Updated
                       </Text>
                       <Text className="text-textMain text-[14px] mt-0 mb-0 font-mono bg-border inline-block px-2 rounded">
                         {branch}
                       </Text>
                     </Column>
                     <Column>
                       <Text className="text-textMuted text-[12px] uppercase tracking-wider font-bold mb-[4px] mt-0 align-right">
                         Commit Hash
                       </Text>
                       <Text className="text-textMain text-[14px] font-mono mt-0 mb-0 align-right">
                         {commitHash}
                       </Text>
                     </Column>
                   </Row>
                </Section>
              </Section>
            )}

            {/* Call To Action */}
            <Section className="text-center mt-[32px]">
              <Link
                href="https://antigravity.dev/dashboard"
                className="bg-transparent border border-solid border-accentBlue text-accentBlue rounded-[6px] text-[14px] font-bold no-underline text-center px-[24px] py-[14px] inline-block w-[200px]"
              >
                VIEW_DASHBOARD
              </Link>
            </Section>

            {/* Footer */}
            <Section className="text-center mt-[32px]">
              <Text className="text-textMuted text-[12px] leading-[20px]">
                Generated autonomously by Antigravity AI Platform.<br />
                © 2026 Antigravity Inc.
              </Text>
            </Section>

          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default AntigravityEmail;
