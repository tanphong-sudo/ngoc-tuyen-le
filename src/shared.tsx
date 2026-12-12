import type {ComponentChildren} from 'preact'
import {Icon} from './icons'
export type Pair = readonly [string,string]
export const t=(en:ComponentChildren,vi:ComponentChildren)=><><span class="en" lang="en">{en}</span><span class="vi" lang="vi">{vi}</span></>
export const label=(en:string,vi:string)=>({'aria-label':en,'data-en':en,'data-vi':vi})
export const outside = {target:'_blank',rel:'noopener noreferrer'}
export const email='lengoctuyen30032006@gmail.com'
export const repo='https://github.com/lengoc-tuyen'
export const linkedin='https://www.linkedin.com/in/ng%E1%BB%8Dc-tuy%E1%BB%81n-l%C3%AA-7a5479227/'
export const scholar='https://scholar.google.com/citations?user=kQRqaIUAAAAJ'
export function Social(){
  return <div class="social">
    <a href={'mailto:'+email} {...label('Email Tuyền','Gửi email cho Tuyền')}><Icon name="mail" size={23}/></a>
    <a href={repo} {...outside} aria-label="GitHub"><Icon name="github" size={22}/></a>
    <a href={linkedin} {...outside} aria-label="LinkedIn"><Icon name="linkedin" size={23}/></a>
  </div>
}
export function Download(){
  return <a class="button" href="Le-Ngoc-Tuyen-CV.pdf" download="Ngoc-Tuyen-Le-CV.pdf"><Icon name="download" size={18}/>{t('Download CV','Tải CV')}</a>
}
export function Wordmark(){
  return <a href="#home" class="wordmark" {...label('Ngoc-Tuyen Le · Home','Ngoc-Tuyen Le · Trang chủ')}>Ngoc-Tuyen Le</a>
}
