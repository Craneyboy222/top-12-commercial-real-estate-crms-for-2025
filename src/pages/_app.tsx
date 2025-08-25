import { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Enterprise CRM Application</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Find and compare the best CRM solutions for your enterprise needs." />
      </Head>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;