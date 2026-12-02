import { useUser } from '../../contexts/UserContext'
import { useRouter } from 'expo-router'
import {ReactNode, useEffect} from 'react'
import { Text } from 'react-native'

type UserProviderProps = {
    children: ReactNode;
}

export const UserOnly = ({ children }: UserProviderProps) => {
    const user = useUser()
    const router = useRouter()

    useEffect(() => {
        if (user?.authChecked && user?.user === null) {
            router.replace("/(auth)")
        }
    }, [user?.user, user?.authChecked])


    if (!user?.authChecked || !user?.user) {
        return (
            <Text>Loading</Text>
        )
    }

    return children
}

