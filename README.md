# Hana David - English Teacher Website

Professional bilingual (English/Hebrew) website for Hana David, an English teacher specializing in 1-on-1 virtual lessons.

## Features

- **Bilingual Support**: Full English and Hebrew support with RTL layout adjustments.
- **Modern Tech Stack**: Built with Next.js 14+ (App Router), TypeScript, and Tailwind CSS.
- **Contact Form**: Integrated with Resend for reliable email delivery.
- **Responsive Design**: Mobile-first approach ensuring a great experience on all devices.
- **SEO Optimized**: Meta tags and structure optimized for search engines.

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd hanna-engteacher
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**:
    Create a `.env.local` file in the root directory and add your Resend API key (if you want to change the hardcoded one, though currently it's in `src/lib/email.ts` for this prototype):
    ```env
    RESEND_API_KEY=re_Teh5acBL_9q3YjXjHsRcw3hkDr9iVsKWU
    ```
    *Note: For this specific build, the API key is directly integrated into `src/lib/email.ts` as requested.*

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  **Open your browser**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## Project Structure

-   `/app`: Next.js App Router pages and layouts.
-   `/components`: Reusable UI components and page sections.
-   `/content`: Localization files (`en.json`, `he.json`).
-   `/lib`: Utility functions, email logic, and i18n configuration.
-   `/public`: Static assets (images, icons).

## Deployment

This project is ready for deployment on [Vercel](https://vercel.com). Simply import the repository and Vercel will handle the rest.