import Image from "next/image";
import { profile } from "@/data/profile";

export function ProfilePhoto() {
  return (
    <div className="portrait-frame">
      {profile.profilePhoto.available ? (
        <Image
          src={profile.profilePhoto.src}
          alt={profile.profilePhoto.alt}
          width={680}
          height={820}
          priority
        />
      ) : (
        <div className="portrait-placeholder" role="img" aria-label="Profile photo placeholder">
          <span className="portrait-initials">{profile.initials}</span>
          <span>[PROFILE PHOTO]</span>
        </div>
      )}
      <p className="portrait-caption">Evacuation Researcher · Modeller · Experimentalist</p>
    </div>
  );
}
