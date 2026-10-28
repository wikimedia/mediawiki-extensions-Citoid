( function ( wb ) {

	'use strict';

	function CitoidClient() {

	}

	CitoidClient.prototype.search = function ( value ) {
		const citoidConfig = mw.config.get( 'wgCitoidConfig' );
		const format = 'mediawiki-basefields';
		const url = citoidConfig.citoidServiceUrl + '/' + format + '/' + encodeURIComponent( value );

		return $.ajax( {
			timeout: 30000,
			method: 'GET',
			url: url
		} );
	};

	wb.CitoidClient = CitoidClient;

}( wikibase ) );
