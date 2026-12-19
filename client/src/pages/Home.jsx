import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import SwiperCore from "swiper"
import "swiper/css/bundle"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import ListingCard from "../Components/ListingCard"
export default function Home() {
     SwiperCore.use(Navigation)
     const [offerListing,setOfferListing]=useState([])
     const [rentListing, setRentListing]=useState([])
     const [saleListing, setSaleListing]=useState([])



    useEffect(()=>{

        const fetchOfferListing=async()=>{
                 
          try {
              
               const res=await fetch(`/api/listing/get?offer=true&limit=4`);
               const data=await res.json();
               setOfferListing(data); 
               await fetchRentListing();
               console.log(data);
            } catch (error) {
               conssole.log(error)
            }

        }       
           
        const fetchRentListing=async()=>{

            try{
                         
                 const res=await fetch(`/api/listing/get?rent=true&limit=4`); 
                 const data=await res.json();
                 setRentListing(data) 
                 await fetchSaleListing() 
      
            }catch(error){
               console.log(error)
            }

        }  

        const fetchSaleListing=async()=>{
           
             try{
                 
                 const res=await fetch(`/api/listing/get?sale=true&limit=4`);
                 const data=await res.json();
                 setSaleListing(data);
          
             }catch(error){

               console.log(error)
             }

        }

 

          fetchOfferListing();
        
    }, [])  




  return (
    <div>
         {/*top*/}
           
          <div  className="flex flex-col gap-6 py-28 px-3 max-w-6xl  mx-auto"  >
              <h1  className="text-slate-700 font-bold text-3xl lg:text-6xl"   >Find your next <span   className="text-slate-500" >Perfect</span><br/>place with ease</h1>
              <p  className="text-gray-500 text-xs sm:text-sm" >
                Sahand Estate is the best place to find your next perfect place to live<br/>
                we have a wide range of properties for you to choose from
              </p> 
              <Link to={"/search"}  className="text-xs sm:text-sm text-blue-800 font-bold hover:underline" >
                  Lets get started now...
              </Link> 
          </div>





         {/*swiper*/}

         <Swiper navigation >
              
                {

                    offerListing && offerListing.length > 0 && offerListing.map((listing)=> (

                         <SwiperSlide>
                               
                                <div className="h-[500px] "  style={{background: `url(${listing.imageUrls[0]}) center no-repeat`,backgroundSize:"cover"   }}    key={listing._id}   >
        
                                </div>

                         </SwiperSlide>

                    )   )


                }

         </Swiper>


         {/*listing result for offer,rent and sale*/}

          <div  className="flex flex-col gap-12 max-w-8xl mx-auto p-2 my-10" >
               
               {
                 offerListing && offerListing.length >0 &&
                 
                 <div  className="flex flex-col gap-2" >
                      
                      <div className="flex flex-col gap-1 my-4" >
                           <h2 className="text-slate-600 text-2xl font-semibold"  >Recent offers</h2>
                           <Link  className="hover:underline text-blue-400 text-sm"   to={"/search?offer=true"} >
                              Show more offers
                           </Link>
                      </div>
                      
                      <div  className="flex flex-wrap gap-10" >
                          {
                              
                               offerListing.map((listing)=>(
                                  
                                  <ListingCard  key={listing._id} listing={listing}  />

                               ))

                          }
                      </div>


                 </div>

               }

              {
                  
                   rentListing && rentListing.length >0 &&
                   
                    <div className="flex flex-col gap-2" >
                          
                          <div className="flex flex-col gap-1 my-4" >
                               <h2 className="text-slate-600 text-2xl font-semibold"  >Recent places fro rent</h2>
                               <Link  className="hover:underline text-blue-400 text-sm"  to={"/search?rent=true"} >
                                  Show more rents
                               </Link>
                          </div>

                          <div  className="flex flex-wrap gap-10">
                               
                               {

                                   rentListing.map((listing)=>(

                                       <ListingCard  key={listing._id} listing={listing}   /> 

                                   ))

                               }
 

                          </div>   

                    </div>

              } 

               
              {

                   saleListing && saleListing.length >0 &&

                   <div className="flex flex-col gap-2">
                       
                        <div className="flex flex-col gap-1">
                            <h2  className="text-slate-600 text-2xl font-semibold" >Recent places for sale</h2>
                            <Link   className="hover:underline  text-sm text-blue-400"  to={'/search?sale=true'} >
                               Show more sales
                            </Link> 
                        </div>
                        
                        <div  className="flex flex-wrap gap-10" >

                             {
                               
                               saleListing.map((listing)=>(

                                  <ListingCard key={listing._id} listing={listing}  /> 

                               ))

                             }     
                    
                        </div>


                   </div>


              }
    





          </div> 

    </div>
  )
}
