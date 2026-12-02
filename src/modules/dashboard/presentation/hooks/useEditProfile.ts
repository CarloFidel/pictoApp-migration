import { useAuthStore } from "@/modules/auth/store/authStore"
import { errorMessageMapperAuth } from "@/modules/auth/utility/error.message.mapper"
import { getAxiosError } from "@/utility/getAxiosError"
import { router } from "expo-router"
import { useEffect, useState } from "react"
import { useEditProfileMutation } from "./profileMutation"

export const useEditProfile = () => {
    const { mutate, isError, isPending, isSuccess, error, data } = useEditProfileMutation()
    const [showPopUp, setShowPopUp] = useState(false)

    const { logIn } = useAuthStore()

    useEffect(() => {
        if (!isSuccess || !data) return
        logIn(data.name, data.lastName, data.email, data.roles, data.token, data.refreshToken, data.avatar)
        router.push("/dashboard")
    }, [isSuccess, data])

    useEffect(() => {
        if (isError) {
            setShowPopUp(true)
        }
    }, [isError])

    const errorMessageFromServer = getAxiosError(error)
    const errorMessage = errorMessageMapperAuth(errorMessageFromServer)

    return {
        mutate,
        isError,
        isPending,
        isSuccess,
        errorMessage,
        showPopUp,
        setShowPopUp
    }

} 