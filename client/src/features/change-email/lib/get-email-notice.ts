import type { EmailChangeStatus, EmailNotice } from '../model/change-email.types';

interface EmailNoticeSource {
  pendingEmail: string | null;
  status: EmailChangeStatus | null;
}

export const getEmailNotice = ({ pendingEmail, status }: EmailNoticeSource): EmailNotice | null => {
  if (pendingEmail) {
    return {
      key: 'emailNotice.requested',
      email: pendingEmail,
      tone: 'success',
    };
  }

  switch (status) {
    case 'changed':
      return { key: 'emailNotice.changed', tone: 'success' };
    case 'confirm_other':
      return {
        key: 'emailNotice.confirmOther',
        tone: 'success',
      };
    case 'failed':
      return {
        key: 'emailNotice.failed',
        tone: 'error',
      };
    default:
      return null;
  }
};
