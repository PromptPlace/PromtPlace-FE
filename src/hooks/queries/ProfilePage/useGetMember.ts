import { getMember } from '@/apis/ProfilePage/profile';
import type { RequestMemberDto } from '@/types/ProfilePage/profile';
import { useQuery } from '@tanstack/react-query';

function useGetMember({ member_id }: RequestMemberDto) {
  return useQuery({
    queryKey: ['member', member_id],
    queryFn: () => getMember({ member_id }),
    enabled: member_id > 0, // 비로그인 기본 user_id(-1)로는 요청하지 않음
    staleTime: Infinity, // 수정시 invalidateQueries
  });
}

export default useGetMember;
