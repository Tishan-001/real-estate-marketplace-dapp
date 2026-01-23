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

    // TODO: Replace with deployed contract address
    const contractAddress = "0x33f8FFE9C232B222f8D7c30506546E0662033062"; // Sepolia

    const checkIfWalletIsConnected = async () => {
        try {
            if (!window.ethereum) return console.log("Make sure you have MetaMask!");

            const accounts = await window.ethereum.request({ method: "eth_accounts" });

            if (accounts.length) {
                const account = accounts[0];
                setCurrentAccount(account);
                // setupContract();
            } else {
                console.log("No authorized account found");
            }
        } catch (error) {
            console.log(error);
        }
    };

    const connectWallet = async () => {
        try {
            if (!window.ethereum) return alert("Get MetaMask!");

            const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });

            setCurrentAccount(accounts[0]);
        } catch (error) {
            console.log(error);
        }
    };

    const getEtherumContract = async () => {
        if (!window.ethereum) return;
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        const signer = provider.getSigner();
        const contract = new ethers.Contract(contractAddress, RealEstateABI.abi, signer);
        return contract;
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

            const contract = await getEtherumContract();

            if (!contract) return;

            const priceWei = ethers.utils.parseUnits(price.toString(), "ether");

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
                baths: property.baths, // string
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

            // property is the tuple return
            // mapping manually based on return order in contract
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

    useEffect(() => {
        checkIfWalletIsConnected();
    }, []);

    return (
        <Web3Context.Provider value={{
            connectWallet,
            currentAccount,
            listProperty,
            getAllProperties,
            getProperty
        }}>
            {children}
        </Web3Context.Provider>
    );
};

export const useWeb3 = () => useContext(Web3Context);
