import { NativeTabs } from 'expo-router/native-tabs';
import {UserOnly} from "../../../components/auth/UserOnly";

export default function TabLayout() {
    return (
        <UserOnly>
            <NativeTabs>
                <NativeTabs.Trigger name="index">
                    <NativeTabs.Trigger.Icon
                        sf={{default: 'house', selected: 'house.fill'}}
                        md={"home"}
                    />
                    <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="search">
                    <NativeTabs.Trigger.Icon
                        sf={{default: 'magnifyingglass.circle', selected: 'magnifyingglass.circle'}}
                        md={"search"}
                    />
                    <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="profile">
                    <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
                </NativeTabs.Trigger>
            </NativeTabs>
        </UserOnly>
    );
}
