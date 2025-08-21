import dynamic from "next/dynamic"
import SkeletonLoading from "@/components/skeleton-loading"

const PasienContainer = dynamic(() => import('@/containers/Pasien'), {
    loading: () => <SkeletonLoading />
})

export default async function Page() {
    return <PasienContainer />
}