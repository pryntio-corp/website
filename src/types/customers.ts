import { Address } from "@/types/address"

type CustomerType = 'PF' | 'PJ'

type CustomerPJSocialMedia = {
  name: string
  url: string
  username?: string
}

interface ICustomerPF {
  name: string
  cpf: string
}

interface ICustomerPJ {
  businessName: string
  tradeName: string
  cnpj: string
  website?: string
  socialMedia?: CustomerPJSocialMedia[]
}

export interface ICustomer {
  id: string
  type: CustomerType
  dataPF: ICustomerPF | null
  dataPJ: ICustomerPJ | null
  address1: Address
  address2?: Address
}