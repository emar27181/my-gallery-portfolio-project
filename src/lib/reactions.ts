export const kinds = ['like','favorite'] as const;
export type ReactionKind = typeof kinds[number];
export const reactionPrefix = 'gallery:reaction:v1:';
export function reactionKey(id: string, kind: ReactionKind) { return reactionPrefix + kind + ':' + encodeURIComponent(id); }
export interface ReactionRepository {
 get(id:string,kind:ReactionKind):boolean;
 set(id:string,kind:ReactionKind,active:boolean):boolean;
}
export function createLocalReactions(storage: Pick<Storage,'getItem'|'setItem'|'removeItem'>): ReactionRepository {
 return {
  get(id,kind) { try { return storage.getItem(reactionKey(id,kind)) === '1'; } catch { return false; } },
  set(id,kind,active) { try { const key=reactionKey(id,kind); if(active)storage.setItem(key,'1');else storage.removeItem(key);return true; } catch { return false; } }
 };
}
