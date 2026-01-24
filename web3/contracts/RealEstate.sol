// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.9;

contract RealEstate {

    // State Variable

    struct Property {
        uint256 propertyId;
        address owner;
        uint256 price;
        string propertyTitle;
        string category;
        string images;
        string propertyAddress;
        string description;
        string status;
        string currency;
        string priceType;
        uint256 beds;
        string baths;
        uint256 sqft;
        uint256 parking;
        uint256 kitchen;
        uint256 yearBuilt;
        string[] amenities;
        address[] reviewers;
        string[] reviews;
    }

    // Mapping for Properties

    mapping(uint256 => Property) private properties;
    uint256 public propertyIndex;

    // Events

    event PropertyListed(uint256 indexed id, address indexed owner, uint256 price);
    event PropertySold(uint256 indexed id, address indexed oldOwner, address indexed newOwner, uint256 price);
    event PropertyResolded(uint256 indexed id, address indexed oldOwner, address indexed newOwner, uint256 price);

    // Reviews

    struct Review {
        address reviewer;
        uint256 productId;
        uint256 rating;
        string comment;
        uint256 likes;
    }

    struct Product {
        uint256 productId;
        uint256 totalRatings;
        uint256 numberOfReviews;
    }

    struct User {
        string username;
        string email;
        bool isRegistered;
    }

    // Mappings for Reviews and Users

    mapping(uint256 => Review[]) private reviews;
    mapping(address => Review[]) private userReviews;
    mapping(uint256 => Product) private products;
    mapping(address => User) private users;

    uint256 public reviewsCounter;

    event ReviewAdded(address indexed reviewer, uint256 indexed productId, uint256 rating, string comment);
    event ReviewLiked(uint256 indexed productId, uint256 indexed reviewIndex, address indexed liker, uint256 likes);
    event UserRegistered(address indexed user, string username);
    
    // Function in contract

    function registerUser(string memory _username, string memory _email) external {
        require(!users[msg.sender].isRegistered, "User already registered");
        require(bytes(_username).length > 0, "Username is required");
        require(bytes(_email).length > 0, "Email is required");

        users[msg.sender] = User(_username, _email, true);
        
        emit UserRegistered(msg.sender, _username);
    }

    function getUser(address _user) external view returns (string memory, string memory, bool) {
        User memory user = users[_user];
        return (user.username, user.email, user.isRegistered);
    }

    function listProperty(
        address _owner, 
        uint256 _price, 
        string memory _propertyTitle, 
        string memory _category, 
        string memory _images, 
        string memory _propertyAddress, 
        string memory _description,
        string memory _status,
        string memory _currency,
        string memory _priceType,
        uint256 _beds,
        string memory _baths,
        uint256 _sqft,
        uint256 _parking,
        uint256 _kitchen,
        uint256 _yearBuilt,
        string[] memory _amenities
    ) external returns (uint256){

            require(users[msg.sender].isRegistered, "User must be registered to list a property");
            require(_price > 0, "Price must be greater than 0.");

            uint256 propertyId = propertyIndex++;

            Property storage newProperty = properties[propertyId];
            newProperty.propertyId = propertyId;
            newProperty.owner = _owner;
            newProperty.price = _price;
            newProperty.propertyTitle = _propertyTitle;
            newProperty.category = _category;
            newProperty.images = _images;
            newProperty.propertyAddress = _propertyAddress;
            newProperty.description = _description;
            newProperty.status = _status;
            newProperty.currency = _currency;
            newProperty.priceType = _priceType;
            newProperty.beds = _beds;
            newProperty.baths = _baths;
            newProperty.sqft = _sqft;
            newProperty.parking = _parking;
            newProperty.kitchen = _kitchen;
            newProperty.yearBuilt = _yearBuilt;
            newProperty.amenities = _amenities;

            emit PropertyListed(propertyId, _owner, _price);

            return propertyId;
        }

    function updateProperty(
        address _owner,
        uint256 _propertyId,
        string memory _propertyTitle,
        string memory _category,
        string memory _images,
        string memory _propertyAddress,
        string memory _description,
        string memory _status,
        string memory _currency,
        string memory _priceType,
        uint256 _beds,
        string memory _baths,
        uint256 _sqft,
        uint256 _parking,
        uint256 _kitchen,
        uint256 _yearBuilt,
        string[] memory _amenities
    ) external returns (uint256){

            Property storage existingProperty = properties[_propertyId];
            
            require(existingProperty.owner == _owner, "Only the owner can update the property.");

            existingProperty.propertyTitle = _propertyTitle;
            existingProperty.category = _category;
            existingProperty.images = _images;
            existingProperty.propertyAddress = _propertyAddress;
            existingProperty.description = _description;
            existingProperty.status = _status;
            existingProperty.currency = _currency;
            existingProperty.priceType = _priceType;
            existingProperty.beds = _beds;
            existingProperty.baths = _baths;
            existingProperty.sqft = _sqft;
            existingProperty.parking = _parking;
            existingProperty.kitchen = _kitchen;
            existingProperty.yearBuilt = _yearBuilt;
            existingProperty.amenities = _amenities;

            return _propertyId;
        }

    function updatePrice(
        address _owner,
        uint256 _propertyId,
        uint256 _newPrice) external returns (string memory){

            Property storage existingProperty = properties[_propertyId];

            require(existingProperty.owner == _owner, "Only the owner can update the price.");
            require(_newPrice > 0, "Price must be greater than 0.");

            existingProperty.price = _newPrice;

            return "Property price updated successfully.";
        }
    
    function buyProperty(
        address _buyer,
        uint256 _propertyId
    ) external payable{

        require(users[msg.sender].isRegistered, "User must be registered to buy a property");
        uint256 amount = msg.value;

        Property storage existingProperty = properties[_propertyId];

        require(amount >= existingProperty.price, "Insufficient funds to buy the property.");
        require(existingProperty.owner != _buyer, "Buyer cannot be the owner of the property.");

        (bool sent, ) = existingProperty.owner.call{value: amount}("");

        if(sent){
            address oldOwner = existingProperty.owner;
            existingProperty.owner = _buyer;
            existingProperty.status = "Sold";

            emit PropertySold(_propertyId, oldOwner, _buyer, amount);
        }
    }

    function getAllProperties() public view returns(Property[] memory){

        uint256 totalProperties = propertyIndex;
        uint256 currentIndex = 0;

        Property[] memory allProperties = new Property[](totalProperties);
        for(uint256 i = 0; i < totalProperties; i++){
            Property storage currentProperty = properties[i];
            allProperties[currentIndex] = currentProperty;
            currentIndex += 1;
        }

        return allProperties;
    }

    function getProperty(uint256 _propertyId) external view returns(
        uint256,
        address,
        uint256,
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        uint256,
        string memory,
        uint256,
        uint256,
        uint256,
        uint256,
        string[] memory
    ){
        Property storage propertyItem = properties[_propertyId];
        return(
            propertyItem.propertyId,
            propertyItem.owner,
            propertyItem.price,
            propertyItem.propertyTitle,
            propertyItem.category,
            propertyItem.images,
            propertyItem.propertyAddress,
            propertyItem.description,
            propertyItem.status,
            propertyItem.currency,
            propertyItem.priceType,
            propertyItem.beds,
            propertyItem.baths,
            propertyItem.sqft,
            propertyItem.parking,
            propertyItem.kitchen,
            propertyItem.yearBuilt,
            propertyItem.amenities
        );
    }

    function getUserProperties(address _owner) external view returns(Property[] memory){

        uint256 totalProperties = propertyIndex;
        uint256 ownerPropertyCount = 0;
        uint256 currentIndex = 0;

        for(uint256 i = 0; i < totalProperties; i++){
            if(properties[i].owner == _owner){
                ownerPropertyCount += 1;
            }
        }

        Property[] memory ownerProperties = new Property[](ownerPropertyCount);
        for(uint256 i = 0; i < totalProperties; i++){
            if(properties[i].owner == _owner){
                Property storage currentProperty = properties[i];
                ownerProperties[currentIndex] = currentProperty;
                currentIndex += 1;
            }
        }

        return ownerProperties;
    }

    // Reviews function

    function addReview(
        address _reviewer,
        uint256 _propertyId,
        uint256 _rating,
        string calldata _comment,
        address _user
    ) external{

        require(users[msg.sender].isRegistered, "User must be registered to add a review");
        require(_rating >= 1 && _rating <= 5, "Rating must be between 1 and 5.");

        Property storage propertyItem = properties[_propertyId];
        propertyItem.reviewers.push(_reviewer);
        propertyItem.reviews.push(_comment);

        Review memory newReview = Review({
            reviewer: _reviewer,
            productId: _propertyId,
            rating: _rating,
            comment: _comment,
            likes: 0
        });

        reviews[_propertyId].push(newReview);
        userReviews[_user].push(newReview);
        products[_propertyId].totalRatings += _rating;
        products[_propertyId].numberOfReviews += 1;
        reviewsCounter += 1;

        emit ReviewAdded(_reviewer, _propertyId, _rating, _comment);
    }

    function getProductReviews(uint256 _propertyId) external view returns(Review[] memory){
        return reviews[_propertyId];
    }

    function getUserReviews(address _user) external view returns(Review[] memory){
            
        uint256 totalReviews = userReviews[_user].length;
        Review[] memory userReviewList = new Review[](totalReviews);

        for(uint256 i = 0; i < userReviews[_user].length; i++){
            uint256 productId = userReviews[_user][i].productId;
            Review[] memory propertyReviews = reviews[productId];

            for(uint256 j = 0; j < propertyReviews.length; j++){
                if(propertyReviews[j].reviewer == _user){
                    userReviewList[i] = propertyReviews[j];
                }
            }
        }

        return userReviewList;
    }

    function likeReview(uint256 _productId, uint256 _reviewIndex, address _user) external{
        
        require(_reviewIndex < reviews[_productId].length, "Invalid review index");
        
        Review storage reviewToLike = reviews[_productId][_reviewIndex];
        reviewToLike.likes += 1;

        emit ReviewLiked(_productId, _reviewIndex, _user, reviewToLike.likes);
    }

    function getHighestatedProduct() external view returns(uint256){

        uint256 highestRating = 0;
        uint256 highestRatedProductId = 0;

        for(uint256 i = 0; i < reviewsCounter; i++){
            uint256 productId = i + 1;

            if(products[productId].numberOfReviews > 0){
                uint256 averageRating = products[productId].totalRatings / products[productId].numberOfReviews;

                if(averageRating > highestRating){
                    highestRating = averageRating;
                    highestRatedProductId = productId;
                }
            }
        }

        return highestRatedProductId;
    }   
}