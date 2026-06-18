import nodemailer from 'nodemailer';

interface WelcomeEmailParams {
  nombre: string;
  email: string;
  password: string;
}

interface EmailResult {
  sent: boolean;
  reason?: string;
}

export async function sendWelcomeEmail({
  nombre,
  email,
  password,
}: WelcomeEmailParams): Promise<EmailResult> {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailPass) {
    console.warn('Credenciales de Gmail no configuradas. Email de bienvenida omitido.');
    return { sent: false, reason: 'missing_credentials' };
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
  });

  const mailOptions = {
    from: `"User Manager" <${gmailUser}>`,
    to: email,
    subject: 'Bienvenido a User Manager',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #4f46e5;">¡Bienvenido, ${nombre}!</h2>
        <p>Tu cuenta ha sido creada exitosamente en <strong>User Manager</strong>.</p>
        <p>Aquí están tus credenciales de acceso:</p>
        <ul>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Contraseña:</strong> ${password}</li>
        </ul>
        <p>Puedes iniciar sesión en la aplicación con estos datos.</p>
        <p style="color: #666; font-size: 12px;">Por seguridad, te recomendamos cambiar tu contraseña después del primer acceso.</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
  return { sent: true };
}
