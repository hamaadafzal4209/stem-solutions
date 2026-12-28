import React from 'react';
import { Head } from 'next/document';
import theme from '../theme/palette';
import brand from 'public/text/brand';

const HeadComponent = () => (
  <Head>
    <meta charSet="utf-8" />
    {/* Use minimum-scale=1 to enable GPU rasterization */}
    <meta
      name="description"
      content={brand.agency.desc}
    />
    {/* Favicon */}
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/svg+xml" href="/images/logo.svg" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    {/* PWA primary color */}
    <meta name="theme-color" content={theme.oceanBlue.palette.primary.main} />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap"
    />
    <link href="https://fonts.googleapis.com/css?family=Roboto+Condensed:400,700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons" />
    <link href="https://unpkg.com/ionicons@3.0.0/dist/css/ionicons.min.css" rel="stylesheet" />
    {/*  Facebook */}
    <meta property="og:site_name" content={brand.agency.name} />
    <meta property="og:locale" content="en_US" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={brand.agency.url} />
    <meta property="og:title" content={brand.agency.name} />
    <meta property="og:description" content={brand.agency.desc} />
    {/*  Twitter */}
    <meta name="twitter:card" content="summary" />
  </Head>
);

export default HeadComponent;
