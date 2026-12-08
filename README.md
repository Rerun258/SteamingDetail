# 🚗 Steaming Detail | Professional Mobile Detailing
### *High-End Steam Sanitation & Interior Restoration*

This is the central repository for **[Steaming Detail](http://localhost:3000/services)**. This platform manages the customer-facing website, automated booking system, and backend notification services that alert the team when a new detail is requested.

## 🛠 Business Infrastructure

* **Frontend**: Built with **Next.js (App Router)** for a fast, "dark-mode" premium user experience.
* **Hosting**: Deployed via **AWS Amplify** for global availability and automatic SSL.
* **Database**: **Amazon DynamoDB** stores all customer bookings and service history securely.
* **Notifications**: Custom **AWS Lambda** & **SES (Simple Email Service)** integration that sends instant booking alerts.
* **DNS & Domain**: Managed through **AWS Route 53** with full DKIM/SPF/DMARC alignment for high email deliverability.

## 📋 Features

- **Dynamic Service Menu**: Showcases [Interior Packages](http://localhost:3000/services) (Level 1-3) and specialty add-ons like [Headlight Restoration](http://localhost:3000/services).
- **Automated Scheduling**: A custom booking form that captures vehicle data, contact info, and specific cleaning needs.
- **Mobile-First Design**: Optimized for customers booking from their driveways on mobile devices.
- **Steam-Focused Branding**: Integrated custom logo and "satisfying clean" aesthetic throughout the UI.

## 🚀 Technical Maintenance

### Updating Services or Pricing
To change prices, package details, or add-on descriptions, edit the items in:
`app/services/page.tsx`

### Modifying the Email Alerts
To adjust who receives booking emails or to edit the email template, update the Lambda handler in:
`amplify/functions/send-email/handler.ts`

### Deploying Changes
Simply push changes to the `main` branch on GitHub. AWS Amplify will automatically detect the changes, run the build, and update the live site at [steamingdetail.com](http://localhost:3000/).

---

### 🎨 Branding Updates
**How to update the Favicon (Browser Tab Icon):**
1. Place your square logo (512x512px) in the `/app` directory.
2. Rename the file to `icon.png`.
3. Delete any existing `favicon.ico` or `icon.svg` in that folder.
4. Push the changes to GitHub.

---
© 2026 Steaming Detail | Built by Trades with Jack