import { getNewNotification } from '@/apis/Navbar/notification';
import { useQuery } from '@tanstack/react-query';

function useGetNewNotification(enabled: boolean) {
  return useQuery({
    queryKey: ['new-notification'],
    queryFn: getNewNotification,
    enabled,
  });
}

export default useGetNewNotification;
