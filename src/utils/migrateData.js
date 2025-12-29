import { collection, doc, setDoc, writeBatch } from 'firebase/firestore';
import { db } from '../config/firebase';
import { restaurants } from '../data/restaurants';

/**
 * One-time script to migrate restaurant data to Firestore
 * Run this in browser console or create a temporary button to execute
 */
export const migrateRestaurantsToFirestore = async () => {
    try {
        console.log('Starting migration...');
        const batch = writeBatch(db);

        for (const restaurant of restaurants) {
            const { menu, ...restaurantData } = restaurant;

            // Add restaurant document
            const restaurantRef = doc(db, 'restaurants', restaurant.id.toString());
            batch.set(restaurantRef, restaurantData);

            // Add menu items as subcollection
            for (const menuItem of menu) {
                const menuRef = doc(db, 'restaurants', restaurant.id.toString(), 'menu', menuItem.id.toString());
                batch.set(menuRef, menuItem);
            }
        }

        await batch.commit();
        console.log('Migration completed successfully!');
        console.log(`Migrated ${restaurants.length} restaurants with their menu items`);
        return { success: true };
    } catch (error) {
        console.error('Migration failed:', error);
        return { success: false, error };
    }
};

// Export for manual execution
if (typeof window !== 'undefined') {
    window.migrateRestaurantsToFirestore = migrateRestaurantsToFirestore;
}
