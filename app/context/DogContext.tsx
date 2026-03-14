"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { dogs as initialDogs } from "../../data/dogs";

export type Dog = {
  id: number | string;
  name: string;
  breed: string;
  age: number | string;
  gender: "Male" | "Female" | string;
  location: string;
  distance?: string;
  interests: string[];
  bio: string;
  image: string;
};

export type Message = {
  id: string;
  sender: "user" | "dog";
  text: string;
  timestamp: Date;
};

export type Filters = {
  breed: string;
  gender: string;
  ageMin: number;
  ageMax: number;
  distance: number; // miles
};

type DogContextType = {
  dogs: Dog[];
  addDog: (dog: Omit<Dog, "id">) => void;
  removeDog: (id: number | string) => void;

  // Matches & Messaging
  matches: Dog[];
  addMatch: (dog: Dog) => void;
  chats: Record<string, Message[]>;
  sendMessage: (matchId: string | number, text: string, sender: "user" | "dog") => void;

  // Likes (for feed page)
  likedDogs: Set<string | number>;
  toggleLike: (id: string | number) => void;

  // Filters
  filters: Filters;
  setFilters: (f: Partial<Filters>) => void;

  // Auth (mock)
  isLoggedIn: boolean;
  currentUser: { name: string; email: string } | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
};

const DogContext = createContext<DogContextType | undefined>(undefined);

const DEFAULT_FILTERS: Filters = {
  breed: "",
  gender: "",
  ageMin: 0,
  ageMax: 20,
  distance: 50,
};

export function DogProvider({ children }: { children: ReactNode }) {
  const [dogs, setDogs] = useState<Dog[]>(initialDogs as Dog[]);
  const [matches, setMatches] = useState<Dog[]>([]);
  const [chats, setChats] = useState<Record<string, Message[]>>({});
  const [likedDogs, setLikedDogs] = useState<Set<string | number>>(new Set());
  const [filters, setFiltersState] = useState<Filters>(DEFAULT_FILTERS);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);

  const addDog = (newDog: Omit<Dog, "id">) => {
    setDogs((prev) => [...prev, { ...newDog, id: Date.now().toString() }]);
  };

  const removeDog = (id: number | string) => {
    setDogs((prev) => prev.filter((dog) => dog.id !== id));
  };

  const addMatch = (dog: Dog) => {
    setMatches((prev) => {
      if (prev.find((m) => m.id === dog.id)) return prev;
      return [...prev, dog];
    });
    setChats((prev) => {
      if (prev[dog.id]) return prev;
      return {
        ...prev,
        [dog.id]: [
          {
            id: Date.now().toString() + "_init",
            sender: "dog" as const,
            text: `Woof! It's a match! 🐾 I'm ${dog.name} — let's play!`,
            timestamp: new Date(),
          },
        ],
      };
    });
  };

  const sendMessage = (matchId: string | number, text: string, sender: "user" | "dog") => {
    const newMessage: Message = {
      id: Date.now().toString() + Math.random().toString(36).substring(7),
      sender,
      text,
      timestamp: new Date(),
    };
    setChats((prev) => ({
      ...prev,
      [matchId]: [...(prev[matchId] || []), newMessage],
    }));
  };

  const toggleLike = (id: string | number) => {
    setLikedDogs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const setFilters = (partial: Partial<Filters>) => {
    setFiltersState((prev) => ({ ...prev, ...partial }));
  };

  const login = (email: string, name?: string) => {
    setIsLoggedIn(true);
    setCurrentUser({ name: name || email.split("@")[0], email });
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <DogContext.Provider
      value={{
        dogs,
        addDog,
        removeDog,
        matches,
        addMatch,
        chats,
        sendMessage,
        likedDogs,
        toggleLike,
        filters,
        setFilters,
        isLoggedIn,
        currentUser,
        login,
        logout,
      }}
    >
      {children}
    </DogContext.Provider>
  );
}

export function useDogs() {
  const context = useContext(DogContext);
  if (context === undefined) {
    throw new Error("useDogs must be used within a DogProvider");
  }
  return context;
}
