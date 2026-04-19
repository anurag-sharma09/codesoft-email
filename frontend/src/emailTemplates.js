/**
 * emailTemplates.js
 * Modular, production-grade HTML email template generator (inline CSS only).
 * Call generateHtml(type, vars) to get an email-compatible HTML string.
 */

// ─── Shared Styles (inline, email-safe) ───────────────────────────────────────
const S = {
  wrapper:      'background:#f1f5f9;padding:40px 20px;font-family:Inter,-apple-system,BlinkMacSystemFont,\'Segoe UI\',sans-serif;',
  card:         'max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);',
  // Header
  header:       'background:#0d1117;padding:28px 32px;text-align:center;border-bottom:1px solid #21262d;',
  logoIcon:     'display:inline-block;width:40px;height:40px;background:linear-gradient(135deg,#1f6feb,#58a6ff);border-radius:10px;text-align:center;line-height:40px;font-size:20px;margin-bottom:12px;',
  brandName:    'color:#e6edf3;font-size:18px;font-weight:700;letter-spacing:0.5px;margin:0;',
  // Hero / Status
  heroSuccess:  'background:linear-gradient(135deg,#0d1117 60%,#0f2922);padding:40px 32px;text-align:center;',
  heroGitHub:   'background:linear-gradient(135deg,#0d1117 60%,#12192f);padding:40px 32px;text-align:center;',
  statusIcon:   'display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:50%;margin-bottom:16px;font-size:28px;',
  successBadge: 'background:rgba(63,185,80,0.12);border:2px solid #3fb950;',
  githubBadge:  'background:rgba(88,166,255,0.12);border:2px solid #58a6ff;',
  heroTitle:    'color:#e6edf3;font-size:22px;font-weight:700;margin:0 0 8px;line-height:1.3;',
  heroSubtitle: 'color:#8b949e;font-size:15px;margin:0;max-width:420px;margin-left:auto;margin-right:auto;',
  // Data Grid
  gridSection:  'padding:28px 32px;background:#ffffff;',
  gridLabel:    'font-size:12px;font-weight:700;color:#8b949e;text-transform:uppercase;letter-spacing:0.06em;margin:0 0 6px;',
  gridValue:    'font-size:14px;color:#24292f;font-family:\'Courier New\',monospace;margin:0;word-break:break-all;',
  gridBlock:    'background:#f6f8fa;border:1px solid #d0d7de;border-radius:8px;padding:14px 16px;margin-bottom:12px;',
  gridRow:      'display:table;width:100%;',
  gridCol:      'display:table-cell;width:50%;vertical-align:top;padding-right:8px;',
  // CTA
  ctaSection:   'padding:8px 32px 32px;text-align:center;',
  ctaBtn:       'display:inline-block;padding:14px 32px;background:#1f6feb;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:600;font-size:15px;letter-spacing:0.02em;',
  // Footer
  footer:       'background:#0d1117;padding:28px 32px;text-align:center;border-top:1px solid #21262d;',
  footerLinks:  'margin-bottom:16px;',
  footerLink:   'color:#8b949e;font-size:13px;text-decoration:none;margin:0 12px;',
  separator:    'color:#484f58;',
  copyright:    'color:#484f58;font-size:12px;margin:0;line-height:1.7;',
  socialRow:    'margin-bottom:16px;',
  socialIcon:   'display:inline-block;width:32px;height:32px;background:#21262d;border-radius:50%;text-align:center;line-height:32px;font-size:14px;margin:0 4px;text-decoration:none;',
};

// ─── Smart Contract Deployment Template ──────────────────────────────────────
const contractTemplate = (v) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${v.subject || 'Deployment Successful — Nexus'}</title>
  <style>
    @media only screen and (max-width:600px){
      .email-card{border-radius:0!important;}
      .grid-col{display:block!important;width:100%!important;padding-right:0!important;margin-bottom:12px;}
      .cta-btn{width:100%!important;box-sizing:border-box;}
      .hero-pad{padding:28px 20px!important;}
      .section-pad{padding:20px 20px!important;}
      .footer-pad{padding:20px!important;}
    }
  </style>
</head>
<body style="${S.wrapper}">
  <table width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr><td align="center">
      <!--[if (gte mso 9)|(IE)]><table width="600" align="center" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
      <div class="email-card" style="${S.card}">

        <!-- ═ HEADER ═══════════════════════════════════════ -->
        <div style="${S.header}">
          <div style="${S.logoIcon}">⚡</div>
          <p style="${S.brandName}">${v.companyName || 'Nexus Platform'}</p>
        </div>

        <!-- ═ HERO / STATUS ════════════════════════════════ -->
        <div class="hero-pad" style="${S.heroSuccess}">
          <div style="${S.statusIcon}${S.successBadge}">✓</div>
          <h1 style="${S.heroTitle}">Smart Contract Deployed</h1>
          <p style="${S.heroSubtitle}">
            Hello <strong style="color:#e6edf3;">${v.recipientName || '{{RecipientName}}'}</strong>,
            your contract has been successfully deployed and verified on-chain.
          </p>
        </div>

        <!-- ═ DATA GRID ════════════════════════════════════ -->
        <div class="section-pad" style="${S.gridSection}">
          <p style="font-size:13px;font-weight:700;color:#57606a;text-transform:uppercase;letter-spacing:0.05em;margin:0 0 16px;border-bottom:1px solid #d0d7de;padding-bottom:10px;">
            Execution Details
          </p>

          <div style="${S.gridBlock}">
            <p style="${S.gridLabel}">Contract Address</p>
            <p style="${S.gridValue};color:#1f6feb;">${v.contractAddress || '{{ContractAddress}}'}</p>
          </div>

          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td width="50%" valign="top" class="grid-col" style="padding-right:8px;">
                <div style="${S.gridBlock}">
                  <p style="${S.gridLabel}">Network</p>
                  <p style="${S.gridValue}">
                    <span style="display:inline-block;width:8px;height:8px;background:#3fb950;border-radius:50%;margin-right:6px;vertical-align:middle;"></span>
                    ${v.network || '{{Network}}'}
                  </p>
                </div>
              </td>
              <td width="50%" valign="top" class="grid-col" style="padding-left:8px;">
                <div style="${S.gridBlock}">
                  <p style="${S.gridLabel}">Timestamp (UTC)</p>
                  <p style="${S.gridValue}">${v.timestamp || '{{Timestamp}}'}</p>
                </div>
              </td>
            </tr>
          </table>
        </div>

        <!-- ═ CTA ══════════════════════════════════════════ -->
        <div class="section-pad" style="${S.ctaSection}">
          <a href="${v.ctaUrl || '#'}" class="cta-btn" style="${S.ctaBtn}">
            View on Explorer →
          </a>
        </div>

        <!-- ═ FOOTER ════════════════════════════════════════ -->
        <div class="footer-pad" style="${S.footer}">
          <div style="${S.socialRow}">
            <a href="#" style="${S.socialIcon}">𝕏</a>
            <a href="#" style="${S.socialIcon}">in</a>
            <a href="#" style="${S.socialIcon}">gh</a>
          </div>
          <div style="${S.footerLinks}">
            <a href="#" style="${S.footerLink}">Privacy Policy</a>
            <span style="${S.separator}">|</span>
            <a href="#" style="${S.footerLink}">Terms</a>
            <span style="${S.separator}">|</span>
            <a href="#" style="${S.footerLink}">Unsubscribe</a>
          </div>
          <p style="${S.copyright}">
            © ${new Date().getFullYear()} ${v.companyName || 'Nexus Platform'}. All rights reserved.<br>
            Sent by the Nexus Autonomous Deployment Agent.
          </p>
        </div>

      </div>
      <!--[if (gte mso 9)|(IE)]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body>
</html>`;

// ─── GitHub Repository Sync Template ─────────────────────────────────────────
const githubTemplate = (v) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${v.subject || 'Repository Synced — Nexus'}</title>
  <style>
    @media only screen and (max-width:600px){
      .email-card{border-radius:0!important;}
      .grid-col{display:block!important;width:100%!important;padding-right:0!important;margin-bottom:12px;}
      .cta-btn{width:100%!important;box-sizing:border-box;}
      .hero-pad{padding:28px 20px!important;}
      .section-pad{padding:20px 20px!important;}
      .footer-pad{padding:20px!important;}
    }
  </style>
</head>
<body style="${S.wrapper}">
  <table width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr><td align="center">
      <!--[if (gte mso 9)|(IE)]><table width="600" align="center" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
      <div class="email-card" style="${S.card}">

        <!-- ═ HEADER ═══════════════════════════════════════ -->
        <div style="${S.header}">
          <div style="${S.logoIcon}">⚡</div>
          <p style="${S.brandName}">${v.companyName || 'Nexus Platform'}</p>
        </div>

        <!-- ═ HERO / STATUS ════════════════════════════════ -->
        <div class="hero-pad" style="${S.heroGitHub}">
          <div style="${S.statusIcon}${S.githubBadge}" title="GitHub Sync">⎇</div>
          <h1 style="${S.heroTitle}">Repository Synced Successfully</h1>
          <p style="${S.heroSubtitle}">
            Hello <strong style="color:#e6edf3;">${v.recipientName || '{{RecipientName}}'}</strong>,
            the following repository has been synchronised with the latest changes.
          </p>
        </div>

        <!-- ═ DATA GRID ════════════════════════════════════ -->
        <div class="section-pad" style="${S.gridSection}">
          <p style="font-size:13px;font-weight:700;color:#57606a;text-transform:uppercase;letter-spacing:0.05em;margin:0 0 16px;border-bottom:1px solid #d0d7de;padding-bottom:10px;">
            Sync Details
          </p>

          <div style="${S.gridBlock}">
            <p style="${S.gridLabel}">Repository</p>
            <p style="${S.gridValue};color:#1f6feb;">${v.repoName || '{{RepositoryName}}'}</p>
          </div>

          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td width="50%" valign="top" class="grid-col" style="padding-right:8px;">
                <div style="${S.gridBlock}">
                  <p style="${S.gridLabel}">Branch</p>
                  <p style="${S.gridValue}">
                    <span style="font-size:11px;background:#ddf4ff;color:#0969da;padding:2px 8px;border-radius:99px;font-weight:600;">${v.branch || '{{Branch}}'}</span>
                  </p>
                </div>
              </td>
              <td width="50%" valign="top" class="grid-col" style="padding-left:8px;">
                <div style="${S.gridBlock}">
                  <p style="${S.gridLabel}">Commit Hash</p>
                  <p style="${S.gridValue};color:#6e40c9;">${v.commitHash || '{{CommitHash}}'}</p>
                </div>
              </td>
            </tr>
          </table>
        </div>

        <!-- ═ CTA ══════════════════════════════════════════ -->
        <div class="section-pad" style="${S.ctaSection}">
          <a href="${v.ctaUrl || '#'}" class="cta-btn" style="${S.ctaBtn}">
            View on GitHub →
          </a>
        </div>

        <!-- ═ FOOTER ════════════════════════════════════════ -->
        <div class="footer-pad" style="${S.footer}">
          <div style="${S.socialRow}">
            <a href="#" style="${S.socialIcon}">𝕏</a>
            <a href="#" style="${S.socialIcon}">in</a>
            <a href="#" style="${S.socialIcon}">gh</a>
          </div>
          <div style="${S.footerLinks}">
            <a href="#" style="${S.footerLink}">Privacy Policy</a>
            <span style="${S.separator}">|</span>
            <a href="#" style="${S.footerLink}">Terms</a>
            <span style="${S.separator}">|</span>
            <a href="#" style="${S.footerLink}">Unsubscribe</a>
          </div>
          <p style="${S.copyright}">
            © ${new Date().getFullYear()} ${v.companyName || 'Nexus Platform'}. All rights reserved.<br>
            Sent by the Nexus CI/CD Automation Agent.
          </p>
        </div>

      </div>
      <!--[if (gte mso 9)|(IE)]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body>
</html>`;

// ─── Marketing / Promotional Template ────────────────────────────────────────
const marketingTemplate = (v) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${v.subject || 'A message from Nexus'}</title>
  <style>
    @media only screen and (max-width:600px){
      .email-card{border-radius:0!important;}
      .feat-col{display:block!important;width:100%!important;padding:0!important;margin-bottom:12px;}
      .cta-btn{width:100%!important;box-sizing:border-box;}
      .hero-title{font-size:26px!important;}
      .hero-pad{padding:32px 20px!important;}
      .section-pad{padding:24px 20px!important;}
    }
  </style>
</head>
<body style="${S.wrapper}">
  <table width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr><td align="center">
      <!--[if (gte mso 9)|(IE)]><table width="600" align="center" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
      <div class="email-card" style="${S.card}">

        <!-- ═ HEADER ═══════════════════════════════════════ -->
        <div style="${S.header}">
          <div style="${S.logoIcon}">⚡</div>
          <p style="${S.brandName}">${v.companyName || 'Nexus Platform'}</p>
        </div>

        <!-- ═ HERO ══════════════════════════════════════════ -->
        <div class="hero-pad" style="background:linear-gradient(135deg,#0d1117,#161b22);padding:48px 32px;text-align:center;">
          <span style="display:inline-block;background:rgba(88,166,255,0.12);border:1px solid #1f6feb;color:#58a6ff;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;padding:4px 14px;border-radius:99px;margin-bottom:20px;">
            ${v.category || 'Announcement'}
          </span>
          <h1 class="hero-title" style="color:#e6edf3;font-size:32px;font-weight:800;margin:0 0 16px;line-height:1.2;letter-spacing:-0.5px;">
            ${v.heroTitle || '{{HeroTitle}}'}
          </h1>
          <p style="color:#8b949e;font-size:16px;margin:0 auto;max-width:440px;line-height:1.7;">
            ${v.heroSubtitle || '{{HeroSubtitle}}'}
          </p>
        </div>

        <!-- ═ MAIN CONTENT ══════════════════════════════════ -->
        <div class="section-pad" style="${S.gridSection}padding:36px 32px;">
          <p style="color:#24292f;font-size:16px;line-height:1.8;margin:0 0 24px;">
            ${v.bodyText || '{{BodyText}}'}
          </p>

          <!-- Feature grid (3 columns) -->
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:28px;">
            <tr>
              <td width="33.3%" valign="top" class="feat-col" style="padding-right:8px;">
                <div style="background:#f6f8fa;border:1px solid #d0d7de;border-radius:8px;padding:16px;text-align:center;">
                  <div style="font-size:24px;margin-bottom:8px;">⚡</div>
                  <p style="font-size:14px;font-weight:700;color:#24292f;margin:0 0 4px;">Lightning Fast</p>
                  <p style="font-size:13px;color:#57606a;margin:0;">Deploy in milliseconds.</p>
                </div>
              </td>
              <td width="33.3%" valign="top" class="feat-col" style="padding:0 4px;">
                <div style="background:#f6f8fa;border:1px solid #d0d7de;border-radius:8px;padding:16px;text-align:center;">
                  <div style="font-size:24px;margin-bottom:8px;">🔐</div>
                  <p style="font-size:14px;font-weight:700;color:#24292f;margin:0 0 4px;">Enterprise Secure</p>
                  <p style="font-size:13px;color:#57606a;margin:0;">Bank‑grade encryption.</p>
                </div>
              </td>
              <td width="33.3%" valign="top" class="feat-col" style="padding-left:8px;">
                <div style="background:#f6f8fa;border:1px solid #d0d7de;border-radius:8px;padding:16px;text-align:center;">
                  <div style="font-size:24px;margin-bottom:8px;">🌐</div>
                  <p style="font-size:14px;font-weight:700;color:#24292f;margin:0 0 4px;">Global Scale</p>
                  <p style="font-size:13px;color:#57606a;margin:0;">50+ edge regions.</p>
                </div>
              </td>
            </tr>
          </table>

          <div style="text-align:center;">
            <a href="${v.ctaUrl || '#'}" class="cta-btn" style="${S.ctaBtn}">
              ${v.ctaText || 'Get Started →'}
            </a>
          </div>
        </div>

        <!-- ═ FOOTER ════════════════════════════════════════ -->
        <div class="footer-pad" style="${S.footer}">
          <div style="${S.socialRow}">
            <a href="#" style="${S.socialIcon}">𝕏</a>
            <a href="#" style="${S.socialIcon}">in</a>
            <a href="#" style="${S.socialIcon}">gh</a>
          </div>
          <div style="${S.footerLinks}">
            <a href="#" style="${S.footerLink}">Privacy Policy</a>
            <span style="${S.separator}">|</span>
            <a href="#" style="${S.footerLink}">Terms of Service</a>
            <span style="${S.separator}">|</span>
            <a href="#" style="${S.footerLink}">Unsubscribe</a>
          </div>
          <p style="${S.copyright}">
            © ${new Date().getFullYear()} ${v.companyName || 'Nexus Platform'}. All rights reserved.<br>
            123 Innovation Drive, San Francisco, CA 94103
          </p>
        </div>

      </div>
      <!--[if (gte mso 9)|(IE)]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body>
</html>`;

// ─── Public API ──────────────────────────────────────────────────────────────
export const TEMPLATE_TYPES = [
  { id: 'contract',  label: '⚡ Contract Deploy', description: 'Smart contract deployment alert' },
  { id: 'github',    label: '⎇ GitHub Sync',      description: 'Repository sync notification' },
  { id: 'marketing', label: '📣 Marketing',        description: 'Promotional / announcement email' },
];

export const generateHtml = (type, vars = {}) => {
  switch (type) {
    case 'contract':  return contractTemplate(vars);
    case 'github':    return githubTemplate(vars);
    case 'marketing': return marketingTemplate(vars);
    default:          return marketingTemplate(vars);
  }
};

export const DEFAULT_VARS = {
  contract: {
    companyName:     'Nexus Platform',
    subject:         'Smart Contract Deployed Successfully',
    recipientName:   '{{RecipientName}}',
    contractAddress: '0x7a58c0be72be218b41c608b7fe7c5bb630736c71',
    network:         'Ethereum Mainnet',
    timestamp:       new Date().toUTCString(),
    ctaUrl:          'https://etherscan.io',
  },
  github: {
    companyName:   'Nexus Platform',
    subject:       'Repository Synced Successfully',
    recipientName: '{{RecipientName}}',
    repoName:      'anurag-sharma09/codesoft-email',
    branch:        'main',
    commitHash:    'a1b2c3d4e5f6',
    ctaUrl:        'https://github.com',
  },
  marketing: {
    companyName:   'Nexus Platform',
    subject:       'Introducing the Next Generation of Developer Tools',
    category:      'Product Update',
    heroTitle:     'The Future of Dev is Here.',
    heroSubtitle:  'Experience unmatched speed, security, and intelligence — built for modern engineering teams.',
    bodyText:      "We've spent the last six months rebuilding our platform from the ground up. The result is a system that's 5× faster, infinitely more secure, and designed to fit seamlessly into your workflow.",
    ctaText:       'Get Early Access →',
    ctaUrl:        'https://nexus.dev',
  },
};
