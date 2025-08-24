"use client"

import Image from "next/image";
import styles from "./page.module.css";
import Builder from "../components/builder"
import Settings from "../components/settings"
import CV from "../components/cv"
import "./page.css"
import {useState} from "react"

export default function Home() {
  const [fullName, setFullName] = useState("Josephine Meyers")
  const [email, setEmail] = useState("lol@gmail.com")
  const [phone, setPhone] = useState('1234567890')
  const [city, setCity] = useState('London')

  const nameChange = (e) => {setFullName(e.target.value)}
  const emailChange = (e) => {setEmail(e.target.value)}
  const phoneChange = (e) => {setPhone(e.target.value)}
  const cityChange = (e) => {setCity(e.target.value)}

  return (
    <div id="main">
      <Settings></Settings>
      <Builder fullName={fullName} nameChange={nameChange} email={email} emailChange={emailChange} phone={phone} phoneChange={phoneChange} city={city} cityChange={cityChange}></Builder>
      <CV fullName={fullName} email={email} phone={phone} city={city}></CV>
    </div>
  );
}

