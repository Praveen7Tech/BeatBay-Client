import { useState } from "react"
import { FollowingSection } from "../../components/profile/FollowingSection"
import { MyPlaylists } from "../../components/profile/MyPlaylist"
import { ProfileHeader } from "../../components/profile/ProfileHeader"
import { EditProfileForm } from "../../components/profile/EditProfileForm"
import { EditPassword } from "../../components/profile/EditPassword"
import { FollowersSection } from "../../components/followers/folowersSection"

type ProfileSection = "default" | "editProfile" | "editPassword"

export default function ProfilePage() {
  const [activeSection, setActiveSection] = useState<ProfileSection>("default")

  const handleCancel = () => setActiveSection("default")

  return (
    <div className="@container min-h-full bg-[#0f0f0f]">
      <ProfileHeader
        onEditClick={() => setActiveSection("editProfile")}
        onEditPasswordClick={() => setActiveSection("editPassword")}
      />

      <div className="mx-auto max-w-6xl px-4 pb-8 @lg:px-8">
        {activeSection === "editProfile" ? (
          <EditProfileForm onCancel={handleCancel} />
        ) : activeSection === "editPassword" ? (
          <EditPassword onCancel={handleCancel} />
        ) : (
          <div className="space-y-8">
            <MyPlaylists />
            <div className="grid gap-4 @2xl:grid-cols-2">
              <FollowingSection />
              <FollowersSection />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
