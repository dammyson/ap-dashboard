import { useUser } from '@/context/AppContext';
import { MutationErrorPayload } from '@/types/types';
import { toast } from 'sonner';
import { useState } from 'react';
import { baseURL } from '@/constants/constants';

export const useGetProfile = () => {
  const { setUser } = useUser();
  const getProfile = async (token: string) => {
    try {
      const data = await fetch(`${baseURL}admin/settings/profile`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      const res = await data.json();
      if (res?.error) {
        toast.error(res?.message);
      } else setUser(res?.data);
    } catch (err) {
      toast.error((err as MutationErrorPayload)?.data?.message);
    }
  };

  return { getProfile };
};

export const useEditProfile = () => {
  const { user, token } = useUser();
  const { getProfile } = useGetProfile();
  const [loading, setLoading] = useState(false);
  const [isEditable, setIsEditatble] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(user?.phone_number);
  const [validate, setValidate] = useState(false);
  const [image, setImage] = useState(user?.image_url);
  const [imageLoading, setImageLoading] = useState(false);

  const editProfile = async (value: string | null) => {
    try {
      setLoading(true);
      const data = await fetch(`${baseURL}admin/settings/edit-profile`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'content-type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          first_name: user?.first_name,
          last_name: user?.last_name,
          phone_number: value,
        }),
      });

      const res = await data.json();
      setLoading(false);
      if (res?.error) {
        toast.error(res.message);
      } else {
        setIsEditatble(false);
        getProfile(token ?? '');
        toast.success(res.message);
      }
    } catch (error) {
      toast.error((error as MutationErrorPayload)?.data?.message);
    }
  };

  const UploadProfileImage = async (image: File) => {
    try {
      setImageLoading(true);

      // Step 1: upload file to get CDN URL
      const formData = new FormData();
      formData.append('file', image);
      const uploadRes = await fetch(`${baseURL}file-upload/admin-image`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
        body: formData,
      });
      const uploadData = await uploadRes.json();

      if (uploadData?.error) {
        setImageLoading(false);
        toast.error(uploadData.message);
        return;
      }

      const fileUrl: string = uploadData.data.file_url;

      // Step 2: save the CDN URL to profile
      const saveRes = await fetch(
        `${baseURL}admin/settings/profile/change-profile-image`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
            'content-type': 'application/json',
          },
          body: JSON.stringify({ image_url: fileUrl }),
        },
      );

      const saveData = await saveRes.json();
      setImageLoading(false);
      if (saveData?.error) {
        toast.error(saveData.message);
      } else {
        setImage(saveData.data.image_url_link);
        token && (await getProfile(token));
        toast.success(saveData.message);
      }
    } catch (error) {
      setImageLoading(false);
      toast.error((error as MutationErrorPayload)?.data?.message);
    }
  };

  return {
    editProfile,
    loading,
    setLoading,
    isEditable,
    setIsEditatble,
    phoneNumber,
    setPhoneNumber,
    validate,
    setValidate,
    image,
    setImage,
    UploadProfileImage,
    imageLoading,
  };
};
