import Head from 'next/head'
import Link from 'next/link'
import {useEffect} from 'react'
import {useRouter} from 'next/router'

export function LegacyRedirect({href}) {
    const router = useRouter()

    useEffect(() => {
        router.replace(href)
    }, [href, router])

    return (
        <>
            <Head>
                <meta httpEquiv="refresh" content={`0;url=${href}`} />
            </Head>
            <p>
                Эта инструкция перенесена. <Link href={href}>Открыть актуальную страницу</Link>.
            </p>
        </>
    )
}
