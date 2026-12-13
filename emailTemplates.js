const BRAND_COLOR = '#1B4F9C';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

export function rankDropHtml({ userName, keyword, oldPosition, newPosition, change, unsubscribeUrl }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rank Drop Alert</title>
</head>
<body style="font-family:Inter,system-ui,sans-serif; background:#F8FAFC; color:#101828; margin:0; padding:0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto; padding:24px;">
    <tr>
      <td style="padding-bottom:24px;">
        <h1 style="margin:0; font-size:24px; color:#101828;">Rank Pilot</h1>
      </td>
    </tr>
    <tr>
      <td style="background:#ffffff; border:1px solid #EAEFF5; border-radius:12px; padding:32px;">
        <h2 style="margin-top:0; font-size:20px; color:#1B4F9C;">📉 Your keyword dropped</h2>
        <p style="font-size:16px; line-height:1.6;">Hi ${userName},</p>
        <p style="font-size:16px; line-height:1.6;">
          Your keyword <strong>${keyword}</strong> dropped from position <strong>#${oldPosition}</strong> to <strong>#${newPosition}</strong> — a change of <strong>${change} positions</strong>.
        </p>
        <p style="font-size:14px; color:#64748b; margin-top:24px;">
          Log in to Rank Pilot to review your rankings and get AI recommendations for improvement.
        </p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">
          <tr>
            <td align="center">
              <a href="${CLIENT_URL}/dashboard" style="background:${BRAND_COLOR}; color:#ffffff; text-decoration:none; padding:12px 24px; border-radius:8px; font-weight:600; display:inline-block;">View Dashboard</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding-top:24px; font-size:12px; color:#94a3b8; text-align:center;">
        <p style="margin:0 0 8px 0;">You received this because you're tracking ${keyword}.</p>
        <p style="margin:0;"><a href="${unsubscribeUrl}" style="color:#94a3b8; text-decoration:underline;">Unsubscribe from alerts</a></p>
      </td>
    </tr>
  </table>
</body>
</html>
`;
}

export function rankDropText({ userName, keyword, oldPosition, newPosition, change }) {
  return `Hi ${userName},

Your keyword "${keyword}" dropped from position #${oldPosition} to #${newPosition} — a change of ${change} positions.

Log in to Rank Pilot to review your rankings and recommendations:
${CLIENT_URL}/dashboard

You received this because you're tracking ${keyword}.
Unsubscribe: ${unsubscribeUrl}
`;
}

export function rankGainHtml({ userName, keyword, oldPosition, newPosition, change, unsubscribeUrl }) {
  const gain = Math.abs(change);
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rank Improvement</title>
</head>
<body style="font-family:Inter,system-ui,sans-serif; background:#F8FAFC; color:#101828; margin:0; padding:0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto; padding:24px;">
    <tr>
      <td style="padding-bottom:24px;">
        <h1 style="margin:0; font-size:24px; color:#101828;">Rank Pilot</h1>
      </td>
    </tr>
    <tr>
      <td style="background:#ffffff; border:1px solid #EAEFF5; border-radius:12px; padding:32px;">
        <h2 style="margin-top:0; font-size:20px; color:#059669;">📈 Your keyword improved</h2>
        <p style="font-size:16px; line-height:1.6;">Hi ${userName},</p>
        <p style="font-size:16px; line-height:1.6;">
          Your keyword <strong>${keyword}</strong> moved up from position <strong>#${oldPosition}</strong> to <strong>#${newPosition}</strong> — a gain of <strong>${gain} positions</strong>.
        </p>
        <p style="font-size:14px; color:#64748b; margin-top:24px;">
          Great progress! Log in to Rank Pilot to keep tracking.
        </p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">
          <tr>
            <td align="center">
              <a href="${CLIENT_URL}/dashboard" style="background:${BRAND_COLOR}; color:#ffffff; text-decoration:none; padding:12px 24px; border-radius:8px; font-weight:600; display:inline-block;">View Dashboard</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding-top:24px; font-size:12px; color:#94a3b8; text-align:center;">
        <p style="margin:0 0 8px 0;">You received this because you're tracking ${keyword}.</p>
        <p style="margin:0;"><a href="${unsubscribeUrl}" style="color:#94a3b8; text-decoration:underline;">Unsubscribe from alerts</a></p>
      </td>
    </tr>
  </table>
</body>
</html>
`;
}

export function rankGainText({ userName, keyword, oldPosition, newPosition, change }) {
  const gain = Math.abs(change);
  return `Hi ${userName},

Great news! Your keyword "${keyword}" improved from position #${oldPosition} to #${newPosition} — a gain of ${gain} positions.

Log in to Rank Pilot to keep tracking:
${CLIENT_URL}/dashboard

You received this because you're tracking ${keyword}.
Unsubscribe: ${unsubscribeUrl}
`;
}

export function testEmailHtml({ userName }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Test Email</title>
</head>
<body style="font-family:Inter,system-ui,sans-serif; background:#F8FAFC; color:#101828; margin:0; padding:0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto; padding:24px;">
    <tr>
      <td style="padding-bottom:24px;">
        <h1 style="margin:0; font-size:24px; color:#101828;">Rank Pilot</h1>
      </td>
    </tr>
    <tr>
      <td style="background:#ffffff; border:1px solid #EAEFF5; border-radius:12px; padding:32px;">
        <h2 style="margin-top:0; font-size:20px; color:#1B4F9C;">Test email received ✅</h2>
        <p style="font-size:16px; line-height:1.6;">Hi ${userName},</p>
        <p style="font-size:16px; line-height:1.6;">
          Your SMTP alerts are working. You'll receive rank-drop and rank-gain notifications here.
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding-top:24px; font-size:12px; color:#94a3b8; text-align:center;">
        <p style="margin:0;"><a href="${CLIENT_URL}" style="color:#94a3b8; text-decoration:underline;">Visit Rank Pilot</a></p>
      </td>
    </tr>
  </table>
</body>
</html>
`;
}

export function testEmailText({ userName }) {
  return `Hi ${userName},

Your Rank Pilot SMTP alerts are working correctly. You'll receive rank-drop and rank-gain notifications here.

Visit Rank Pilot: ${CLIENT_URL}
`;
}
