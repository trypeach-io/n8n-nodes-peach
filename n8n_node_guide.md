# Peach WhatsApp Integration for n8n: A Beginner's Guide

This guide explains what the Peach WhatsApp node for n8n does, how it helps your business, and how to set it up—without needing to write any code.

---

## What is Peach?
[Peach](https://trypeach.ai) is an official Meta-partnered WhatsApp platform that lets businesses create automated, interactive experiences on WhatsApp. Think of it as a tool that lets you send marketing updates, answer customer questions using AI, and manage customer chats under your official WhatsApp Business number.

## What is this n8n Node?
n8n is an automation tool that connects different apps together (like connecting your CRM, Google Sheets, or email to WhatsApp). This custom Peach node allows you to easily connect Peach to your other business tools.

For example, when a new lead fills out a form on your website, n8n can automatically tell Peach to send them a WhatsApp message.

---

## Key Features Supported

Here is a breakdown of what you can do with the Peach node in n8n:

### 1. Send Personalized Messages (Templates)
WhatsApp requires businesses to use pre-approved templates (like welcome messages, shipping updates, or booking confirmations). With this node, you can send these templates automatically.
*   **Personalization:** You can fill in custom details automatically (e.g., "Hi [Name], your order [Order ID] has shipped!").

### 2. Launch Broadcast Campaigns
If you want to send an update, sale offer, or newsletter to a group of customers at once, you can trigger a WhatsApp Broadcast directly from your workflow.

### 3. Smart AI Chatbot Handoff (AI Agent Handoff)
You can route incoming customer replies directly to a specific AI assistant (Agent) that you've built inside Peach.
*   **How it works:** When a customer receives a message and replies, the AI Agent takes over the chat to answer their questions, schedule appointments, or handle support.

### 4. Manage Contact Information
Keep your contact list in sync. You can add new contacts, update their details, or manage who has opted in/out of receiving WhatsApp messages.

---

## Common Ways to Use This Integration

*   **Welcome New Signups:** When a user signs up on your website, send them a friendly WhatsApp welcome message with details on how to get started.
*   **Abandoned Cart Recovery:** If a customer leaves items in their shopping cart, send a reminder with a discount code on WhatsApp after 1 hour.
*   **Instant Lead Response:** As soon as a lead is captured in your CRM (like HubSpot or Salesforce), ping them on WhatsApp to schedule a call.
*   **Interactive AI Assistants:** Hook up your backend database to WhatsApp and let a Peach AI Agent answer customer questions about pricing, availability, or order status.

---

## Simple Setup Guide

### Step 1: Install the Node in n8n
1. Open your n8n dashboard.
2. Go to **Settings > Community Nodes**.
3. Click **Install a community node**.
4. Type in: `@peachai/n8n-nodes-peach`
5. Agree to the installation and click **Install**.

### Step 2: Connect your Peach Account
To allow n8n to send messages on your behalf, you need to link your Peach account:
1. Log in to your [Peach Dashboard](https://app.trypeach.ai).
2. Go to **Developers > API Keys**.
3. Create a new API Key and copy it.
4. In n8n, when configuring the Peach node, click **Create New Credential** and paste your API Key.

---

## Need Help?
*   Read the official developer guides at [docs.trypeach.ai](https://docs.trypeach.ai).
*   For questions or support, reach out to the team at **support@trypeach.ai**.
