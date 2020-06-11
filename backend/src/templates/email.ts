export const emailVerification = (name: string, verificationLink: string) => `
     <h4>Hi ${name},</h4>
     <p>
       Thanks for joining Fishmarket. Follow this link to verify your email address: 
       <a href="${verificationLink}">${verificationLink}</a>
     </p>
     <p>If you have problems, please paste the above URL into your web browser</p>
     <p>Thanks,<br/>Your Fishmarket Team</p>
  `;

export const passwordReset = (name: string, resetLink: string) => `
     <h4>Dear ${name},</h4>
     <p>
       To reset your password for your Fishmarket account, click the web address below
       <a href="${resetLink}">${resetLink}</a>
     </p>
     <p>If you have problems, please paste the above URL into your web browser</p>
     <p>Thanks,<br/>Your Fishmarket Team</p>
  `;

export const jobMatched = (name: string, applicationLink: string) => `
    <h4>Dear ${name},</h4>
    <p>You have matched with a job. Click <a href="${applicationLink}">here</a> to view it!</p>
  `;

export const newApplicant = (name: string, applicationLink: string) => `
    <h4>Dear ${name},</h4>
    <p>You have a new applicant for one of the jobs you sent out. Click <a href="${applicationLink}">here</a> to view it!</p>
  `;
