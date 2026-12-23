package com.roombunk.config;

import java.util.List;
import java.util.Set;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import lombok.RequiredArgsConstructor;
import com.roombunk.models.Listing;
import com.roombunk.models.User;
import com.roombunk.models.enums.AmenityType;
import com.roombunk.models.enums.GuestAccessType;
import com.roombunk.models.enums.ListingStatus;
import com.roombunk.models.enums.PropertyType;
import com.roombunk.repositories.ListingRepository;
import com.roombunk.repositories.UserRepository;

@Configuration
@RequiredArgsConstructor
public class DataSeeder {

        private final ListingRepository listingRepository;
        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;

        @Bean
        CommandLineRunner seedMockData() {
                return args -> {
                        if (listingRepository.count() > 0) {
                                return;
                        }

                        User host = userRepository.findAll().stream().findFirst().orElseGet(this::createHost);

                        listingRepository.saveAll(List.of(
                                        buildListing(
                                                        "Cosy canal house in Amsterdam", "Charming 2-bedroom canal home with a sunny terrace, wooden floors, and a short walk to Jordaan.", PropertyType.HOUSE, GuestAccessType.ENTIRE_PLACE, "Prinsengracht 123", "Amsterdam", "North Holland", "1015 AB", "Netherlands", 4, 2, 1, 2, true, Set.of(AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.BALCONY, AmenityType.WASHER, AmenityType.FREE_PARKING), 195.0, 35.0, 4, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Boutique studio near Utrecht Centrum", "Light-filled studio with a queen bed, Dutch design details, and quick access to the old town.", PropertyType.STUDIO, GuestAccessType.PRIVATE_ROOM, "Biltstraat 48", "Utrecht", "Utrecht", "3512 CT", "Netherlands", 2, 1, 1, 1, false, Set.of(AmenityType.WIFI, AmenityType.TV, AmenityType.KITCHEN, AmenityType.WORKSPACE, AmenityType.ELEVATOR), 118.0, 20.0, 2, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Modern apartment with Rotterdam skyline view", "Stylish apartment in a quiet building with luxury finishes, a balcony and panoramic city views.", PropertyType.APARTMENT, GuestAccessType.ENTIRE_PLACE, "Kop van Zuid 21", "Rotterdam", "South Holland", "3072 BG", "Netherlands", 5, 2, 2, 2, true, Set.of(AmenityType.WIFI, AmenityType.AIR_CONDITIONING, AmenityType.BALCONY, AmenityType.GYM, AmenityType.SMOKE_ALARM), 245.0, 45.0, 5, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Garden cottage in Haarlem", "Peaceful countryside cottage with a private garden, bike storage and easy access to beaches.", PropertyType.HOUSE, GuestAccessType.ENTIRE_PLACE, "Zijlstraat 9", "Haarlem", "North Holland", "2011 PL", "Netherlands", 3, 2, 1, 1, true, Set.of(AmenityType.WIFI, AmenityType.GARDEN, AmenityType.BBQ, AmenityType.KITCHEN, AmenityType.BATHTUB), 160.0, 30.0, 3, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Historic loft in Delft", "Converted warehouse loft close to the centre, featuring high ceilings and a cozy reading nook.", PropertyType.APARTMENT, GuestAccessType.ENTIRE_PLACE, "Oude Delft 88", "Delft", "South Holland", "2611 HH", "Netherlands", 2, 1, 1, 1, false, Set.of(AmenityType.WIFI, AmenityType.TV, AmenityType.WORKSPACE, AmenityType.STEP_FREE_ACCESS, AmenityType.IRON), 135.0, 25.0, 2, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Sunlit maisonette in Maastricht", "A bright family-friendly home with a terrace, walkable neighbourhood and local market access.", PropertyType.HOUSE, GuestAccessType.ENTIRE_PLACE, "Céramique Boulevard 12", "Maastricht", "Limburg", "6221 KV", "Netherlands", 6, 3, 2, 3, true, Set.of(AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.BALCONY, AmenityType.PETS_ALLOWED, AmenityType.FREE_PARKING), 280.0, 50.0, 6, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Cozy apartment in Groningen", "Modern apartment near the city centre with a spacious living room, workspace and views over the canals.", PropertyType.APARTMENT, GuestAccessType.ENTIRE_PLACE, "Herestraat 42", "Groningen", "Groningen", "9711 LM", "Netherlands", 3, 1, 1, 2, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.WORKSPACE, AmenityType.TV, AmenityType.WASHER
                                                        ), 125.0, 20.0, 3, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Luxury penthouse in The Hague", "Spacious penthouse with floor-to-ceiling windows, modern interiors and easy access to Scheveningen beach.", PropertyType.APARTMENT, GuestAccessType.ENTIRE_PLACE, "Laan van Meerdervoort 75", "The Hague", "South Holland", "2517 AN", "Netherlands", 6, 3, 2, 3, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.AIR_CONDITIONING, AmenityType.BALCONY, AmenityType.TV, AmenityType.ELEVATOR, AmenityType.WASHER
                                                        ), 310.0, 55.0, 6, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Quiet studio near Eindhoven Strijp-S", "Compact modern studio ideal for solo travellers and business trips, close to Strijp-S and Eindhoven Centraal.", PropertyType.STUDIO, GuestAccessType.ENTIRE_PLACE, "Torenallee 34", "Eindhoven", "North Brabant", "5617 BD", "Netherlands", 2, 1, 1, 1, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.WORKSPACE, AmenityType.TV, AmenityType.KITCHEN, AmenityType.ELEVATOR
                                                        ), 105.0, 15.0, 2, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Family home near the beach in Scheveningen", "Comfortable family home within walking distance of the beach, featuring a private garden and large kitchen.", PropertyType.HOUSE, GuestAccessType.ENTIRE_PLACE, "Keizerstraat 118", "The Hague", "South Holland", "2584 BK", "Netherlands", 8, 4, 2, 5, true, Set.of(
                                                                        AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.GARDEN, AmenityType.BBQ, AmenityType.PETS_ALLOWED, AmenityType.WASHER
                                                        ), 340.0, 45.0, 8, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Minimalist room in Amsterdam De Pijp", "Private room in a stylish apartment surrounded by cafés, restaurants and the Albert Cuyp Market.", PropertyType.APARTMENT, GuestAccessType.PRIVATE_ROOM, "Ferdinand Bolstraat 91", "Amsterdam", "North Holland", "1072 LD", "Netherlands", 2, 1, 1, 1, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.WORKSPACE, AmenityType.IRON, AmenityType.WASHER
                                                        ), 89.0, 10.0, 2, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Spacious townhouse in Leiden", "Traditional Dutch townhouse with modern interiors, a private garden and easy access to Leiden University.", PropertyType.HOUSE, GuestAccessType.ENTIRE_PLACE, "Rapenburg 63", "Leiden", "South Holland", "2311 GJ", "Netherlands", 5, 3, 2, 3, true, Set.of(
                                                                        AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.GARDEN, AmenityType.BATHTUB, AmenityType.WASHER
                                                        ), 210.0, 35.0, 5, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Modern stay near Nijmegen centre", "Comfortable apartment close to restaurants, cafés and the Waal river, perfect for weekend trips.", PropertyType.APARTMENT, GuestAccessType.ENTIRE_PLACE, "Bisschop Hamerstraat 18", "Nijmegen", "Gelderland", "6511 NB", "Netherlands", 4, 2, 1, 2, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.TV, AmenityType.WORKSPACE, AmenityType.SMOKE_ALARM
                                                        ), 145.0, 25.0, 4, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Riverside apartment in Arnhem", "Bright apartment near the Rhine with a balcony, modern kitchen and easy access to Arnhem Centraal.", PropertyType.APARTMENT, GuestAccessType.ENTIRE_PLACE, "Rijnkade 36", "Arnhem", "Gelderland", "6811 HB", "Netherlands", 4, 2, 1, 2, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.BALCONY, AmenityType.TV, AmenityType.ELEVATOR
                                                        ), 155.0, 25.0, 4, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Student-friendly room in Groningen", "Simple private room close to the university and Noorderplantsoen with fast Wi-Fi and a dedicated workspace.", PropertyType.APARTMENT, GuestAccessType.PRIVATE_ROOM, "Nieuwe Kijk in 't Jatstraat 27", "Groningen", "Groningen", "9712 SE", "Netherlands", 1, 1, 1, 1, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.WORKSPACE, AmenityType.KITCHEN, AmenityType.WASHER
                                                        ), 65.0, 0.0, 1, ListingStatus.LIVE, false, host
                                        ), buildListing(
                                                        "Designer apartment in Rotterdam", "Contemporary apartment near the Markthal with an open kitchen, large windows and modern Dutch furniture.", PropertyType.APARTMENT, GuestAccessType.ENTIRE_PLACE, "Blaak 31", "Rotterdam", "South Holland", "3011 GA", "Netherlands", 4, 2, 1, 2, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.AIR_CONDITIONING, AmenityType.TV, AmenityType.ELEVATOR, AmenityType.WORKSPACE
                                                        ), 205.0, 35.0, 4, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Canal-side studio in Utrecht", "Small but beautifully designed studio overlooking one of Utrecht's historic canals.", PropertyType.STUDIO, GuestAccessType.ENTIRE_PLACE, "Oudegracht 151", "Utrecht", "Utrecht", "3511 AL", "Netherlands", 2, 1, 1, 1, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.TV, AmenityType.SMOKE_ALARM
                                                        ), 140.0, 15.0, 2, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Large family house in Amersfoort", "Spacious home in a quiet neighbourhood with a garden, parking and plenty of room for families.", PropertyType.HOUSE, GuestAccessType.ENTIRE_PLACE, "Utrechtseweg 104", "Amersfoort", "Utrecht", "3818 EP", "Netherlands", 7, 4, 2, 5, true, Set.of(
                                                                        AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.GARDEN, AmenityType.BBQ, AmenityType.FREE_PARKING, AmenityType.PETS_ALLOWED
                                                        ), 260.0, 40.0, 7, ListingStatus.LIVE, true, host
                                        ), buildListing(
                                                        "Upcoming loft in Groningen", "Industrial-style loft currently being prepared for guests near Groningen's city centre.", PropertyType.APARTMENT, GuestAccessType.ENTIRE_PLACE, "Gedempte Zuiderdiep 55", "Groningen", "Groningen", "9711 HC", "Netherlands", 4, 2, 1, 2, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.WORKSPACE
                                                        ), 150.0, 25.0, 4, ListingStatus.DRAFT, false, host
                                        ), buildListing(
                                                        "Classic Amsterdam canal apartment", "Traditional canal apartment with tall windows, original details and views over the historic centre.", PropertyType.APARTMENT, GuestAccessType.ENTIRE_PLACE, "Keizersgracht 214", "Amsterdam", "North Holland", "1016 DZ", "Netherlands", 4, 2, 1, 2, false, Set.of(
                                                                        AmenityType.WIFI, AmenityType.KITCHEN, AmenityType.TV, AmenityType.WASHER, AmenityType.IRON
                                                        ), 225.0, 40.0, 4, ListingStatus.ARCHIVED, true, host
                                        )
                        ));
                };
        }

        private User createHost() {
                User user = new User();
                String hashedPassword = passwordEncoder.encode("password123");

                user.setUsername("dutchhost");
                user.setEmail("host@staycay.nl");
                user.setPassword(hashedPassword);
                return userRepository.save(user);
        }

        private Listing buildListing(
                                     String title, String description, PropertyType propertyType, GuestAccessType guestAccess, String address, String city, String province, String postalCode, String country, Integer guests, Integer bedrooms, Integer bathrooms, Integer beds, Boolean petFriendly, Set<AmenityType> amenities, Double basePrice, Double extraGuestPrice, Integer maxGuests, ListingStatus status, Boolean verified, User host
        ) {
                Listing listing = new Listing();
                listing.setTitle(title);
                listing.setDescription(description);
                listing.setPropertyType(propertyType);
                listing.setGuestAccess(guestAccess);
                listing.setAddress(address);
                listing.setCity(city);
                listing.setProvince(province);
                listing.setPostalCode(postalCode);
                listing.setCountry(country);
                listing.setGuests(guests);
                listing.setBedrooms(bedrooms);
                listing.setBathrooms(bathrooms);
                listing.setBeds(beds);
                listing.setPetFriendly(petFriendly);
                listing.setAmenities(amenities);
                listing.setBasePrice(basePrice);
                listing.setExtraGuestPrice(extraGuestPrice);
                listing.setMaxGuests(maxGuests);
                listing.setStatus(status);
                listing.setVerified(verified);
                listing.setHost(host);
                return listing;
        }
}
