export interface FetchFuzzySearchResponseModel {
    products: FuzzySearchResponseModel[];
}

export interface FuzzySearchResponseModel {
    id: number;
    title: string;
    directions: string;
    faqs: string;
    productDetails: string;
    webBullets: string;
    webCopy: string;
    familyCode: string;

}