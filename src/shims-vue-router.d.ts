declare module 'vue-router' {
    import { RouteRecordRaw, Router, RouterOptions } from 'vue-router'

    export interface RouteMeta {
        [key: string]: any
    }

    export interface RouteLocationNormalized {
        path: string
        name?: string | null
        params: Record<string, any>
        query: Record<string, any>
        hash: string
        fullPath: string
        matched: RouteRecordRaw[]
        meta: RouteMeta
        redirectedFrom?: RouteLocationNormalized
    }

    export function createRouter(options: RouterOptions): Router
    export function createWebHistory(base?: string): RouterHistory
    export function createWebHashHistory(base?: string): RouterHistory
    export function createMemoryHistory(base?: string): RouterHistory

    export interface RouterHistory {
        // базовые методы
    }

    export type RouteRecordRaw = any
}