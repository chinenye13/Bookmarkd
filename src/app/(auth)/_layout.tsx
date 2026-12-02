import {Stack} from "expo-router";
import {GuestOnly} from "../../../components/auth/GuestOnly";

export default function AuthLayout() {
    return (
        <GuestOnly>
            <Stack>
                <Stack.Screen name={'index'} options={{headerShown: false}} />
                <Stack.Screen name={'SignIn'} options={{headerShown: false, presentation: "modal" }} />
                <Stack.Screen name={'SignUp'} options={{headerShown: false, presentation: "modal"}} />
            </Stack>
        </GuestOnly>
    )
}