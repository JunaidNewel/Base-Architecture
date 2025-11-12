import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class SharepointService {
  async uploadFile(file: Express.Multer.File, body: any) {
    // Example: expects body to have client_id, client_secret, tenant_id, resource, site_domain, etc.
    const {
      client_id,
      client_secret,
      tenant_id,
      resource,
      site_domain,
      login_url,
      server_relative_url,
      sharepoint_access_url,
      folder_path,
      file_name,
    } = body;

    // 1. Get access token
    const tokenUrl = login_url.replace('$#tenantid#$', tenant_id);
    const postData = new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: `${client_id}@${tenant_id}`,
      client_secret,
      resource: `${resource}/${site_domain}@${tenant_id}`,
    });
    const tokenRes = await axios.post(tokenUrl, postData, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    const access_token = tokenRes.data.access_token;

    // 2. Upload file to SharePoint
    const uploadUrl = `${sharepoint_access_url}/_api/web/GetFolderByServerRelativeUrl('${server_relative_url + folder_path}')/Files/add(url='${file_name}', overwrite=true)`;
    const uploadRes = await axios.post(uploadUrl, file.buffer, {
      headers: {
        Authorization: `Bearer ${access_token}`,
        'Content-Type': '',
        'IF-MATCH': '*',
      },
    });
    return { success: true, data: uploadRes.data };
  }
}
