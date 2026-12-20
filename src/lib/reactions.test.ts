import {describe,it,expect} from 'vitest';
import {createLocalReactions,reactionKey} from './reactions';
const fake=()=>{const map=new Map<string,string>();return {map,getItem:(k:string)=>map.get(k)??null,setItem:(k:string,v:string)=>{map.set(k,v)},removeItem:(k:string)=>{map.delete(k)}}};
describe('reactions',()=>{
 it('idempotent, separate kinds and IDs',()=>{const s=fake(),a=createLocalReactions(s);for(let i=0;i<100;i++)expect(a.set('a','like',true)).toBe(true);expect(s.map.size).toBe(1);expect(a.get('a','favorite')).toBe(false);expect(a.get('b','like')).toBe(false);a.set('a','favorite',true);expect(createLocalReactions(s).get('a','like')).toBe(true);a.set('a','like',false);expect(a.get('a','like')).toBe(false);expect(a.get('a','favorite')).toBe(true)});
 it('storage failure',()=>{const s=fake();const a=createLocalReactions({...s,setItem:()=>{throw Error('quota')}});expect(a.set('a','like',true)).toBe(false);expect(a.get('a','like')).toBe(false)});
 it('IDs do not collide',()=>{expect(reactionKey('a:b','like')).not.toBe(reactionKey('a%3Ab','like'))});
});
