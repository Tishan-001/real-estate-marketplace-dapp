"use client";

import React, { useState, useEffect, useContext, createContext } from "react";
import { ethers } from "ethers";
import RealEstateABI from "../app/RealEstate.json";

declare global {
    interface Window {
        ethereum: any;
    }
}

// Context
const Web3Context = createContext<any>(null);

export const Web3Provider = ({ children }: { children: React.ReactNode }) => {
    const [currentAccount, setCurrentAccount] = useState<string | null>(null);
    const [contract, setContract] = useState<ethers.Contract | null>(null);

    const contractAddress = "0x8a1EaFDDb0b9903723dBAd1E52050BA086A897a2"; // Sepolia
    const fallbackRPC = "https://eth-sepolia.g.alchemy.com/v2/AiM9f5LBXNR6uS8U3pyuD";

    const checkIfWalletIsConnected = async () => {
        try {
            if (typeof window === "undefined" || !window.ethereum) return;

            const accounts = await window.ethereum.request({ method: "eth_accounts" });

            if (accounts.length) {
                // Check if user has explicitly disconnected
                if (localStorage.getItem("walletDisconnected") === "true") {
                    console.log("User explicitly disconnected");
                    return;
                }

                const account = accounts[0];
                setCurrentAccount(account);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const connectWallet = async () => {
        try {
            if (typeof window === "undefined" || !window.ethereum) return alert("Get MetaMask!");

            const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });

            localStorage.removeItem("walletDisconnected");
            setCurrentAccount(accounts[0]);
        } catch (error) {
            console.log(error);
        }
    };

    const disconnect = () => {
        localStorage.setItem("walletDisconnected", "true");
        setCurrentAccount(null);
    };

    const getEtherumContract = async (needSigner = false) => {
        if (needSigner && typeof window !== "undefined" && window.ethereum) {
            const provider = new ethers.providers.Web3Provider(window.ethereum);
            const signer = provider.getSigner();
            const contract = new ethers.Contract(contractAddress, RealEstateABI.abi, signer);
            return contract;
        } else {
            // Always use fallback RPC for reading data to avoid network mismatch issues with MetaMask
            const provider = new ethers.providers.JsonRpcProvider(fallbackRPC, {
                name: 'sepolia',
                chainId: 11155111,
            });
            const contract = new ethers.Contract(contractAddress, RealEstateABI.abi, provider);
            return contract;
        }
    };

    const listProperty = async (form: any) => {
        try {
            const {
                title,
                propertyType,
                price,
                description,
                images,
                location,
                status,
                currency,
                priceType,
                beds,
                baths,
                sqft,
                parking,
                kitchen,
                yearBuilt,
                amenities
            } = form;

            const contract = await getEtherumContract(true);

            if (!contract) return;

            const priceFiat = parseFloat(price.toString());
            let priceInETH = priceFiat;

            if (currency && currency !== "ETH") {
                const currencyKey = currency.toLowerCase();
                const rate = ethPrices[currencyKey];
                if (rate && rate > 0) {
                    priceInETH = priceFiat / rate;
                    console.log(`Converting ${priceFiat} ${currency} to ${priceInETH} ETH using rate 1 ETH = ${rate} ${currency}`);
                } else {
                    console.warn(`No exchange rate found for ${currency}, defaulting to 1:1 conversion or original value.`);
                }
            }

            // Using toFixed(18) to avoid floating point precision issues when parsing to Wei
            const priceWei = ethers.utils.parseUnits(priceInETH.toFixed(18), "ether");

            const transaction = await contract.listProperty(
                currentAccount,
                priceWei,
                title,
                propertyType,
                JSON.stringify(images),
                location,
                description,
                status,
                currency,
                priceType,
                beds,
                baths,
                sqft,
                parking,
                kitchen,
                yearBuilt,
                amenities
            );

            await transaction.wait();
            console.log("Transaction Success", transaction);
            return transaction;

        } catch (error) {
            console.log("Error listing property", error);
            throw error;
        }
    };

    const updateProperty = async (form: any) => {
        try {
            const {
                propertyId,
                title,
                propertyType,
                price,
                description,
                images,
                location,
                status,
                currency,
                priceType,
                beds,
                baths,
                sqft,
                parking,
                kitchen,
                yearBuilt,
                amenities
            } = form;

            const contract = await getEtherumContract(true);
            if (!contract) return;

            const priceFiat = parseFloat(price.toString());
            let priceInETH = priceFiat;

            if (currency && currency !== "ETH") {
                const currencyKey = currency.toLowerCase();
                const rate = ethPrices[currencyKey];
                if (rate && rate > 0) {
                    priceInETH = priceFiat / rate;
                }
            }

            const priceWei = ethers.utils.parseUnits(priceInETH.toFixed(18), "ether");

            // We also need to update price if it changed, though the contract has updatePrice too
            // However updateProperty in Solidity doesn't update price.
            // Let's check updateProperty in RealEstate.sol again.

            const transaction = await contract.updateProperty(
                currentAccount,
                propertyId,
                title,
                propertyType,
                JSON.stringify(images),
                location,
                description,
                status,
                currency,
                priceType,
                beds,
                baths,
                sqft,
                parking,
                kitchen,
                yearBuilt,
                amenities
            );

            await transaction.wait();

            // If price is also provided and different, update it
            // Actually, for resale, we definitely want to update price.
            await contract.updatePrice(currentAccount, propertyId, priceWei);

            console.log("Property Updated Successfully", transaction);
            return transaction;
        } catch (error) {
            console.log("Error updating property", error);
            throw error;
        }
    };

    const getAllProperties = async () => {
        try {
            const contract = await getEtherumContract();
            if (!contract) return [];

            const properties = await contract.getAllProperties();

            const parsedProperties = properties.map((property: any) => ({
                propertyId: property.propertyId.toNumber(),
                owner: property.owner,
                price: ethers.utils.formatEther(property.price),
                title: property.propertyTitle,
                category: property.category,
                images: property.images ? JSON.parse(property.images) : [],
                location: property.propertyAddress,
                description: property.description,
                status: property.status,
                currency: property.currency,
                priceType: property.priceType,
                beds: property.beds.toNumber(),
                baths: property.baths,
                sqft: property.sqft.toNumber(),
                parking: property.parking.toNumber(),
                kitchen: property.kitchen.toNumber(),
                yearBuilt: property.yearBuilt.toNumber(),
                amenities: property.amenities
            }));

            return parsedProperties;
        } catch (error) {
            console.log("Error fetching properties", error);
            return [];
        }
    }

    const getProperty = async (id: number) => {
        try {
            const contract = await getEtherumContract();
            if (!contract) return null;

            const property = await contract.getProperty(id);

            return {
                propertyId: property[0].toNumber(),
                owner: property[1],
                price: ethers.utils.formatEther(property[2]),
                title: property[3],
                category: property[4],
                images: property[5] ? JSON.parse(property[5]) : [],
                location: property[6],
                description: property[7],
                status: property[8],
                currency: property[9],
                priceType: property[10],
                beds: property[11].toNumber(),
                baths: property[12],
                sqft: property[13].toNumber(),
                parking: property[14].toNumber(),
                kitchen: property[15].toNumber(),
                yearBuilt: property[16].toNumber(),
                amenities: property[17]
            };
        } catch (error) {
            console.log("Error fetching property", error);
            return null;
        }
    }

    const registerUser = async (username: string, email: string) => {
        try {
            const contract = await getEtherumContract(true);
            if (!contract) return;

            const transaction = await contract.registerUser(username, email);
            await transaction.wait();

            return transaction;
        } catch (error) {
            console.log("Error registering user", error);
            throw error;
        }
    };

    const getUser = async (address: string) => {
        try {
            const contract = await getEtherumContract();
            if (!contract) return null;

            const user = await contract.getUser(address);
            return {
                username: user[0],
                email: user[1],
                isRegistered: user[2]
            };
        } catch (error) {
            console.log("Error fetching user", error);
            return null;
        }
    };

    const getProductReviews = async (productId: number) => {
        try {
            const contract = await getEtherumContract();
            if (!contract) return [];

            const reviews = await contract.getProductReviews(productId);

            const parsedReviews = reviews.map((review: any) => ({
                reviewer: review.reviewer,
                productId: review.productId.toNumber(),
                rating: review.rating.toNumber(),
                comment: review.comment,
                likes: review.likes.toNumber()
            }));

            return parsedReviews;
        } catch (error) {
            console.log("Error fetching reviews", error);
            return [];
        }
    }

    const buyProperty = async (propertyId: number, price: string) => {
        try {
            const contract = await getEtherumContract(true);
            if (!contract) return;

            const priceWei = ethers.utils.parseUnits(price, "ether");

            const transaction = await contract.buyProperty(currentAccount, propertyId, {
                value: priceWei,
            });

            await transaction.wait();
            console.log("Property Bought", transaction);
            return transaction;
        } catch (error) {
            console.log("Error buying property", error);
            throw error;
        }
    };

    const getUserProperties = async (address: string) => {
        try {
            const contract = await getEtherumContract();
            if (!contract) return [];

            const properties = await contract.getUserProperties(address);

            const parsedProperties = properties.map((property: any) => ({
                propertyId: property.propertyId.toNumber(),
                owner: property.owner,
                price: ethers.utils.formatEther(property.price),
                title: property.propertyTitle,
                category: property.category,
                images: property.images ? JSON.parse(property.images) : [],
                location: property.propertyAddress,
                description: property.description,
                status: property.status,
                currency: property.currency,
                priceType: property.priceType,
                beds: property.beds.toNumber(),
                baths: property.baths,
                sqft: property.sqft.toNumber(),
                parking: property.parking.toNumber(),
                kitchen: property.kitchen.toNumber(),
                yearBuilt: property.yearBuilt.toNumber(),
                amenities: property.amenities
            }));

            return parsedProperties;
        } catch (error) {
            console.log("Error fetching user properties", error);
            return [];
        }
    };

    const addReview = async (propertyId: number, rating: number, comment: string) => {
        try {
            const contract = await getEtherumContract(true);
            if (!contract) return;

            const transaction = await contract.addReview(
                currentAccount,
                propertyId,
                rating,
                comment,
                currentAccount
            );

            await transaction.wait();
            console.log("Review Added", transaction);
            return transaction;
        } catch (error) {
            console.log("Error adding review", error);
            throw error;
        }
    };

    const [ethPrices, setEthPrices] = useState<{ [key: string]: number }>({});

    useEffect(() => {
        checkIfWalletIsConnected();
        const fetchEthPrices = async () => {
            try {
                const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd,eur,gbp,cad");
                const data = await res.json();
                setEthPrices({
                    usd: data.ethereum.usd,
                    eur: data.ethereum.eur,
                    gbp: data.ethereum.gbp,
                    cad: data.ethereum.cad
                });
            } catch (error) {
                console.error("Failed to fetch ETH prices", error);
            }
        };
        fetchEthPrices();
    }, []);

    return (
        <Web3Context.Provider value={{
            connectWallet,
            currentAccount,
            listProperty,
            updateProperty,
            getAllProperties,
            getProperty,
            registerUser,
            getUser,
            getUserProperties,
            getProductReviews,
            buyProperty,
            addReview,
            disconnect,
            ethPrice: ethPrices.usd,
            ethPrices
        }}>
            {children}
        </Web3Context.Provider>
    );
};

export const useWeb3 = () => useContext(Web3Context);
