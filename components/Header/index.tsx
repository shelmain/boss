"use client";
import styles from "./index.module.scss";
import Image from "next/image";
import logo from "@/public/images/logo-bossvn.webp";
import Link from "next/link";
import {useTranslation} from 'next-i18next'


export default function Header() {
  const {t} = useTranslation('header')
  return <div className={styles.header_wrapper}>
    <div className={styles.header_content}>
      <Link href={"/"}>
        <Image src={logo} alt="logo" width={92} height={40}/>
      </Link>
      <Link href={"/"} className={styles.header_item_link}>
        {t('Home')}
      </Link>
      <Link href={"/"} className={styles.header_item_link}>
        {t('Recommend')}
      </Link>
      <Link href={"/"} className={styles.header_item_link}>
        {t('Search')}
      </Link>
      <Link href={"/"} className={styles.header_item_link}>
        {t('Company')}
      </Link>
      <Link href={"/"} className={styles.header_item_link}>
        {t('News')}
      </Link>
      <Link href={"/"} className={styles.header_item_link}>
        {t('AboutUs')}
      </Link>
    </div>
    Header
  </div>;
}

