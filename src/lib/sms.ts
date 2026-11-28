// ==============================================================================
// LOHWS SMS OTP Service (TRAI-DLT Registered)
// ==============================================================================

export async function sendSMSOTP(phone: string, otp: string): Promise<{ success: boolean; message: string }> {
  const provider = process.env.SMS_PROVIDER || 'mock';

  if (provider === 'mock' || process.env.NODE_ENV !== 'production') {
    console.log(`[SMS MOCK] 📱 To: ${phone} | Header: LOHWS | Message: "Your LOHWS verification code is ${otp}. Valid for 10 minutes."`);
    return { success: true, message: 'Mock OTP logged successfully' };
  }

  // Production implementation for MSG91 / 2Factor
  try {
    const apiKey = process.env.SMS_API_KEY;
    if (!apiKey) throw new Error('SMS_API_KEY missing');

    // Example payload for DLT-approved template
    const response = await fetch(`https://control.msg91.com/api/v5/otp?template_id=${process.env.SMS_DLT_TEMPLATE_ID}&mobile=${phone}&authkey=${apiKey}&otp=${otp}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) throw new Error('Failed to send OTP via SMS gateway');
    return { success: true, message: 'OTP sent via DLT gateway' };
  } catch (error: any) {
    console.error('SMS Gateway Error:', error);
    return { success: false, message: error.message };
  }
}

export async function sendSMSNotification(
  phone: string,
  message: string
): Promise<{ success: boolean; message: string }> {
  const provider = process.env.SMS_PROVIDER || 'mock';

  // Always log notification to server console for complete audit trail
  console.log(`[SMS NOTIFICATION] 📱 To: ${phone} | Header: LOHWS | Message: "${message}"`);

  if (provider === 'mock' || process.env.NODE_ENV !== 'production') {
    return { success: true, message: 'Notification logged successfully' };
  }

  try {
    const apiKey = process.env.SMS_API_KEY;
    if (!apiKey) {
      return { success: true, message: 'SMS key pending, notification logged' };
    }

    const response = await fetch('https://control.msg91.com/api/v5/flow/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        authkey: apiKey,
      },
      body: JSON.stringify({
        template_id: process.env.SMS_DLT_CAMPAIGN_TEMPLATE_ID || '',
        short_url: '0',
        recipients: [{ mobiles: phone, message }],
      }),
    });

    return { success: response.ok, message: response.ok ? 'Dispatched via DLT' : 'Failed' };
  } catch (error: any) {
    console.warn('SMS Gateway Warning:', error);
    return { success: false, message: error.message };
  }
}
