import { MdLocationOn } from "react-icons/md"
import { Link } from "react-router-dom"
function ListingCard({listing}) {


  return (
    <div className="bg-white shadow-md hover:shadow-lg  transition-shadow overflow-hidden rounded-lg w-full sm:w-80 ">
        <Link to={`/listing/${listing._id}`} >

             <img src={listing.imageUrls[0]}  className="w-full h-40 hover:scale-105 transition-scale duration-300  object-fit"   alt={listing._name + " image"}  /> 
             <div className="p-2 flex flex-col gap-2 mt-3" >
                <p  className="truncate text-lg text-slate-700 font-semibold" >{listing.name}</p>
                <div className="flex items-center gap-1 w-full" >
                    <MdLocationOn   className="w-4 h-4 text-green-700" />
                    <p className="truncate text-sm text-gray-700 " >{listing.address}</p>
                </div>
                <p  className="truncate text-sm  text-gray-700 line-clamp-2" >{listing.description}</p>
                <p className="text-gray-700 "  >${listing?.offer? (+listing.regularPrice - (+listing.discountPrice)).toLocaleString("en-US") :
                 listing.regularPrice.toLocaleString("en-US")}{listing?.rent && "/month" }</p>
                 <div className="flex items-center gap-3 text-slate-700">
                      
                      <p  className="text-xs font-bold" >
                           {listing?.bathrooms > 1 ? listing.bathrooms + " baths":listing.bathrooms + " bath"}
                      </p>
                     <p className="text-xs font-bold" >
                         {listing?.bedrooms > 1 ? listing.bedrooms + " beds" : listing.bedrooms + " bed"  }  
                     </p> 
                 </div>
             </div>
        
        </Link>
    </div>
  )
}

export default ListingCard
