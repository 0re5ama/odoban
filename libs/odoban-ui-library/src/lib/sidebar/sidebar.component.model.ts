export interface SidebarComponentModel {
    title: string;
    activeOption: number;
    options: SidebarOptionModel[];
}

export interface SidebarOptionModel {
    id: number;
    title: string;
    url: string;
}

export type SidebarClickHandler = (id: number) => void;
