import type { FreedomMeta } from '../meta';
import type { FreedomSlug } from '../types';

/** The names, promises and search lines of the five programmes, in Korean. */
export const META_KO: Record<FreedomSlug, FreedomMeta> = {
  anxiety: {
    name: '불안에서 벗어나기',
    short: '불안',
    promise:
      '가슴이 조여 올 때 할 일, 그리고 불안 때문에 피하던 일로 돌아가는 법.',
  },
  overthinking: {
    name: '생각 과잉에서 벗어나기',
    short: '생각 과잉',
    promise: '새벽 2시에 맴도는 생각을 알아차리고, 더 빨리 빠져나와요.',
  },
  'guilt-and-shame': {
    name: '죄책감과 수치심에서 벗어나기',
    short: '죄책감과 수치심',
    promise: '바로잡을 수 있는 건 바로잡고, 스스로에게 내리던 판결은 멈춰요.',
  },
  unforgiveness: {
    name: '원망에서 벗어나기',
    short: '원망',
    promise:
      '내 마음의 평화를 위해, 내 속도로 오래된 상처를 내려놓아요. 경계는 지키면서요.',
  },
  porn: {
    name: '포르노에서 벗어나기',
    short: '포르노',
    promise:
      '끊고 싶은 습관의 힘을 조금씩 빼요. 한 번 실수해도 1일 차로 돌아가지 않아요.',
  },
};
