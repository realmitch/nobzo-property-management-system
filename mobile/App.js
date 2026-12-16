import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

// Your computer's local network IP address
const API_URL = "http://192.168.0.111:5000/api/properties";

export default function App() {
  const [properties, setProperties] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchProperties = async () => {
    try {
      setError("");

      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load properties.");
      }

      setProperties(data.properties || []);
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchProperties();
  };

  const formatPrice = (price) => {
    return `₦${Number(price || 0).toLocaleString("en-NG")}`;
  };

  const getLocation = (location) => {
    if (!location) return "Location unavailable";

    return [
      location.city,
      location.state,
      location.country,
    ]
      .filter(Boolean)
      .join(", ") || location.address || "Location unavailable";
  };

  const renderPropertyImage = (images, large = false) => {
    const imageUrl = Array.isArray(images) ? images[0] : null;

    if (imageUrl) {
      return (
        <Image
          source={{ uri: imageUrl }}
          style={large ? styles.largeImage : styles.propertyImage}
          resizeMode="cover"
        />
      );
    }

    return (
      <View
        style={[
          styles.imagePlaceholder,
          large && styles.largeImage,
        ]}
      >
        <Text style={styles.placeholderIcon}>🏡</Text>
        <Text style={styles.placeholderText}>NOBZO Properties</Text>
      </View>
    );
  };

  const renderProperty = ({ item }) => (
    <Pressable
      style={styles.propertyCard}
      onPress={() => setSelectedProperty(item)}
    >
      {renderPropertyImage(item.images)}

      <View style={styles.propertyContent}>
        <Text style={styles.propertyTitle} numberOfLines={1}>
          {item.title}
        </Text>

        <Text style={styles.location}>
          📍 {getLocation(item.location)}
        </Text>

        <Text style={styles.price}>
          {formatPrice(item.price)}
        </Text>

        <View style={styles.propertyFooter}>
          <Text style={styles.propertyType}>
            {item.propertyType || "Property"}
          </Text>

          <Text style={styles.viewDetails}>
            View details →
          </Text>
        </View>
      </View>
    </Pressable>
  );

  if (selectedProperty) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

        <ScrollView>
          <Pressable
            style={styles.backButton}
            onPress={() => setSelectedProperty(null)}
          >
            <Text style={styles.backText}>← Back to properties</Text>
          </Pressable>

          {renderPropertyImage(selectedProperty.images, true)}

          <View style={styles.detailsContent}>
            <Text style={styles.detailsTitle}>
              {selectedProperty.title}
            </Text>

            <Text style={styles.detailsPrice}>
              {formatPrice(selectedProperty.price)}
            </Text>

            <Text style={styles.detailsLocation}>
              📍 {getLocation(selectedProperty.location)}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>
              Property Information
            </Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Property Type</Text>
              <Text style={styles.infoValue}>
                {selectedProperty.propertyType || "Not specified"}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Listing Type</Text>
              <Text style={styles.infoValue}>
                {selectedProperty.listingType || "Not specified"}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Bedrooms</Text>
              <Text style={styles.infoValue}>
                {selectedProperty.bedrooms ?? "Not specified"}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Bathrooms</Text>
              <Text style={styles.infoValue}>
                {selectedProperty.bathrooms ?? "Not specified"}
              </Text>
            </View>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Description</Text>

            <Text style={styles.description}>
              {selectedProperty.description ||
                "No description available for this property."}
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>NOBZO</Text>
          <Text style={styles.tagline}>PROPERTY MANAGEMENT</Text>
        </View>

        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>PROPERTIES</Text>
        </View>
      </View>

      <View style={styles.headingContainer}>
        <Text style={styles.heading}>Explore Properties</Text>
        <Text style={styles.subheading}>
          Discover properties available for rent and sale.
        </Text>
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#176B52" />
          <Text style={styles.statusText}>
            Loading properties...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorTitle}>
            Something went wrong
          </Text>
          <Text style={styles.statusText}>{error}</Text>

          <Pressable
            style={styles.retryButton}
            onPress={() => {
              setLoading(true);
              fetchProperties();
            }}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </Pressable>
        </View>
      ) : properties.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorIcon}>🏡</Text>
          <Text style={styles.errorTitle}>
            No Properties Available
          </Text>
          <Text style={styles.statusText}>
            There are currently no properties to display.
          </Text>

          <Pressable
            style={styles.retryButton}
            onPress={onRefresh}
          >
            <Text style={styles.retryText}>Refresh</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={properties}
          keyExtractor={(item) => item._id}
          renderItem={renderProperty}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={["#176B52"]}
            />
          }
          ListHeaderComponent={
            <Text style={styles.resultsText}>
              {properties.length} propert
              {properties.length === 1 ? "y" : "ies"} found
            </Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7F6",
  },

  header: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 22,
    paddingVertical: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  brand: {
    fontSize: 27,
    fontWeight: "800",
    color: "#176B52",
    letterSpacing: 2,
  },

  tagline: {
    fontSize: 9,
    color: "#777777",
    letterSpacing: 2,
    marginTop: 2,
  },

  headerBadge: {
    backgroundColor: "#E8F3EE",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },

  headerBadgeText: {
    color: "#176B52",
    fontSize: 10,
    fontWeight: "700",
  },

  headingContainer: {
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 15,
  },

  heading: {
    fontSize: 25,
    fontWeight: "800",
    color: "#172B24",
  },

  subheading: {
    fontSize: 13,
    color: "#777777",
    marginTop: 7,
  },

  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 30,
  },

  resultsText: {
    fontSize: 12,
    color: "#777777",
    marginBottom: 12,
  },

  propertyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    overflow: "hidden",
    marginBottom: 18,
    elevation: 2,
  },

  propertyImage: {
    width: "100%",
    height: 190,
    backgroundColor: "#E8F0EC",
  },

  imagePlaceholder: {
    width: "100%",
    height: 190,
    backgroundColor: "#E2EEE8",
    alignItems: "center",
    justifyContent: "center",
  },

  placeholderIcon: {
    fontSize: 45,
  },

  placeholderText: {
    color: "#176B52",
    fontWeight: "700",
    marginTop: 8,
  },

  propertyContent: {
    padding: 16,
  },

  propertyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#172B24",
  },

  location: {
    fontSize: 12,
    color: "#777777",
    marginTop: 8,
  },

  price: {
    fontSize: 19,
    color: "#176B52",
    fontWeight: "800",
    marginTop: 12,
  },

  propertyFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },

  propertyType: {
    color: "#777777",
    fontSize: 11,
    textTransform: "capitalize",
  },

  viewDetails: {
    color: "#176B52",
    fontWeight: "700",
    fontSize: 12,
  },

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  statusText: {
    color: "#777777",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 21,
  },

  errorIcon: {
    fontSize: 38,
    marginBottom: 12,
  },

  errorTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#172B24",
  },

  retryButton: {
    backgroundColor: "#176B52",
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: 9,
    marginTop: 20,
  },

  retryText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  backButton: {
    padding: 20,
  },

  backText: {
    color: "#176B52",
    fontWeight: "700",
    fontSize: 14,
  },

  largeImage: {
    width: "100%",
    height: 260,
    backgroundColor: "#E2EEE8",
  },

  detailsContent: {
    padding: 22,
  },

  detailsTitle: {
    fontSize: 23,
    fontWeight: "800",
    color: "#172B24",
  },

  detailsPrice: {
    fontSize: 24,
    fontWeight: "800",
    color: "#176B52",
    marginTop: 12,
  },

  detailsLocation: {
    fontSize: 13,
    color: "#777777",
    marginTop: 10,
  },

  divider: {
    height: 1,
    backgroundColor: "#E5E5E5",
    marginVertical: 22,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#172B24",
    marginBottom: 15,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  infoLabel: {
    color: "#777777",
    fontSize: 13,
  },

  infoValue: {
    color: "#172B24",
    fontWeight: "600",
    fontSize: 13,
    textTransform: "capitalize",
  },

  description: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 24,
  },
});