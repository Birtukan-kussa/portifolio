import * as React from 'react';

interface EmailTemplateProps {
  email: string;
  subject: string;
  message: string;
}

export function EmailTemplate({ email, subject, message }: EmailTemplateProps) {
  return (
    <div>
      <h1>New message from your portfolio</h1>
      <p><strong>From:</strong> {email}</p>
      <p><strong>Subject:</strong> {subject}</p>
      <p><strong>Message:</strong></p>
      <p>{message}</p>
    </div>
  );
}