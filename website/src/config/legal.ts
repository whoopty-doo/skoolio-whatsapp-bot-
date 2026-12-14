import type {CollectionEntry} from 'astro:content';
import type {Locale} from './site';

export function localizedLegal(entries:CollectionEntry<'legal'>[],locale:Locale){
 return [...new Set(entries.map(entry=>entry.data.slug))].map(slug=>{
  const source=entries.find(entry=>entry.data.slug===slug&&entry.data.locale==='en');
  if(!source)throw new Error(`Missing published English policy: ${slug}`);
  return entries.find(entry=>entry.data.slug===slug&&entry.data.locale===locale)??source;
 });
}

export function legalPaths(entries:CollectionEntry<'legal'>[],slug:string){
 return [...new Set([slug,...entries.filter(entry=>entry.data.slug===slug).flatMap(entry=>entry.data.aliases)])];
}
