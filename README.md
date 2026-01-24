# RealPro - Blockchain Real Estate Marketplace

RealPro is a modern, decentralized real estate marketplace that allows users to list, buy, and review properties securely on the Ethereum blockchain. It combines the trust of smart contracts with a premium, high-performance web experience.

## ✨ Key Features

- **Blockchain Powered**: All listings, transactions, and reviews are stored on-chain (Sepolia Testnet).
- **MetaMask Integration**: Secure wallet connection for authentication and payments.
- **Real-time Pricing**: Automatic ETH to USD conversion using the CoinGecko API.
- **Image Hosting**: Integrated with Cloudinary for fast, secure image uploads and transformation.
- **Email Notifications**: "Contact Agent" feature powered by EmailJS with a seamless `mailto:` fallback.
- **Premium UI/UX**: Built with Next.js, Tailwind CSS, and `react-hot-toast` for fluid notifications.
- **Agent Profiles**: Dynamic agent discovery based on unique blockchain wallets.

## 🛠 Tech Stack

- **Frontend**: Next.js 15+, TypeScript, Tailwind CSS, Ethers.js
- **Smart Contracts**: Solidity, Hardhat
- **Media**: Cloudinary
- **Notifications**: React Hot Toast
- **Messaging**: EmailJS
- **Price Data**: CoinGecko API

---

## 🚀 Getting Started

### 1. Prerequisites
- [MetaMask](https://metamask.io/) browser extension.
- [Node.js](https://nodejs.org/) installed on your machine.
- Some Sepolia Test ETH (Get it from a [faucet](https://sepoliafaucet.com/)).

### 2. Installation

Clone the repository and install dependencies for both the frontend and web3 folders:

```bash
# Install Frontend dependencies
cd frontend
npm install

# Install Smart Contract dependencies
cd ../web3
npm install
```

### 3. Environment Configuration

Create a `.env.local` file in the `frontend` directory:

```bash
# Cloudinary (for Image Uploads)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_unsigned_preset

# EmailJS
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_key
```

### 4. Running the Project

```bash
cd frontend
npm run dev
```
The application will be available at `http://localhost:3000`.

---

## 📜 Smart Contract

The contract is deployed on the **Sepolia Testnet**.

- **Contract Address**: `0x06C9f331C41Fde4F671d59C2855F7Fced6061F6a`
- **Network**: Sepolia (Ethereum Testnet)

## 📁 Project Structure

- `/frontend`: Next.js application, components, and Web3 context logic.
- `/web3`: Hardhat environment, Solidity smart contracts, and deployment scripts.

---

Built with ❤️ for the future of Real Estate.
